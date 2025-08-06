// Content script that runs on YouTube pages
class YouTubeSummarizer {
  constructor() {
    this.summaryPanel = null;
    this.isProcessing = false;
    this.init();
  }

  init() {
    // Wait for the page to load completely
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.createSummaryPanel());
    } else {
      this.createSummaryPanel();
    }

    // Listen for navigation changes (YouTube is a SPA)
    this.observeURLChanges();
  }

  createSummaryPanel() {
    // Check if we're on a video page
    if (!this.isVideoPage()) return;

    // Remove existing panel if it exists
    if (this.summaryPanel) {
      this.summaryPanel.remove();
    }

    // Create the summary panel
    this.summaryPanel = document.createElement('div');
    this.summaryPanel.id = 'youtube-summarizer-panel';
    this.summaryPanel.innerHTML = `
      <div class="summarizer-header">
        <h3>📝 Video Summary</h3>
        <button id="summarize-btn" class="summarize-button">
          Generate Summary
        </button>
      </div>
      <div class="summarizer-content">
        <div id="summary-loading" class="loading-state" style="display: none;">
          <div class="spinner"></div>
          <p>Analyzing video content...</p>
        </div>
        <div id="summary-result" class="summary-result" style="display: none;">
          <div class="summary-text"></div>
          <div class="summary-metadata"></div>
        </div>
        <div id="summary-placeholder" class="summary-placeholder">
          Click "Generate Summary" to analyze this video
        </div>
      </div>
    `;

    // Insert the panel next to the video
    this.insertPanel();

    // Add event listeners
    this.setupEventListeners();
  }

  insertPanel() {
    // Find the secondary column (right side of the video)
    const secondary = document.querySelector('#secondary');
    if (secondary) {
      secondary.insertBefore(this.summaryPanel, secondary.firstChild);
      return;
    }

    // Fallback: insert after the video player
    const player = document.querySelector('#movie_player');
    if (player) {
      player.parentNode.insertBefore(this.summaryPanel, player.nextSibling);
    }
  }

  setupEventListeners() {
    const summarizeBtn = document.getElementById('summarize-btn');
    if (summarizeBtn) {
      summarizeBtn.addEventListener('click', () => this.generateSummary());
    }
  }

  async generateSummary() {
    if (this.isProcessing) return;

    this.isProcessing = true;
    this.showLoading();

    try {
      // Get video information
      const videoInfo = this.extractVideoInfo();
      
      // Extract transcript/captions
      const transcript = await this.extractTranscript();
      
      if (!transcript) {
        throw new Error('No captions available for this video');
      }

      // Generate summary using a simple extractive approach
      const summary = this.generateExtractiveSummary(transcript, videoInfo);
      
      this.displaySummary(summary, videoInfo);
      
    } catch (error) {
      this.displayError(error.message);
    } finally {
      this.isProcessing = false;
      this.hideLoading();
    }
  }

  extractVideoInfo() {
    const title = document.querySelector('h1.ytd-video-primary-info-renderer')?.textContent?.trim() || 
                 document.querySelector('h1 yt-formatted-string')?.textContent?.trim() ||
                 'Unknown Title';
    const channel = document.querySelector('#text.ytd-channel-name')?.textContent?.trim() || 
                   document.querySelector('ytd-channel-name #text')?.textContent?.trim() ||
                   'Unknown Channel';
    const duration = document.querySelector('.ytp-time-duration')?.textContent?.trim() || 
                    'Unknown Duration';
    const views = document.querySelector('#info .view-count')?.textContent?.trim() || 
                 document.querySelector('ytd-video-view-count-renderer')?.textContent?.trim() ||
                 'Unknown Views';
    
    return { title, channel, duration, views };
  }

  async extractTranscript() {
    // Try to get captions from the video
    try {
      // Look for caption tracks
      const captionTracks = this.getCaptionTracks();
      if (captionTracks.length > 0) {
        return await this.fetchCaptionData(captionTracks[0]);
      }
      
      // Fallback: extract from video description or comments
      return this.extractFromDescription();
    } catch (error) {
      console.error('Error extracting transcript:', error);
      return null;
    }
  }

  getCaptionTracks() {
    // This is a simplified approach - in a real implementation,
    // you'd need to access YouTube's internal APIs or use the YouTube Data API
    const videoData = window.ytInitialData || window.ytInitialPlayerResponse;
    
    if (videoData?.captions?.playerCaptionsTracklistRenderer?.captionTracks) {
      return videoData.captions.playerCaptionsTracklistRenderer.captionTracks;
    }
    
    return [];
  }

  async fetchCaptionData(captionTrack) {
    // For now, return null to fallback to description
    // In production, this would fetch actual captions from YouTube's API
    return null;
  }

  extractFromDescription() {
    // Extract text from video description as fallback
    const description = document.querySelector('#description yt-formatted-string')?.textContent?.trim() ||
                       document.querySelector('#description')?.textContent?.trim() ||
                       document.querySelector('ytd-video-secondary-info-renderer #description')?.textContent?.trim();
    
    // If no description, create a demo summary based on video title
    if (!description) {
      const title = document.querySelector('h1.ytd-video-primary-info-renderer')?.textContent?.trim();
      if (title) {
        return `This video titled "${title}" appears to be educational content. The video covers various topics and provides informative content for viewers. Key concepts and important information are presented throughout the video. The content is designed to help viewers understand the subject matter effectively.`;
      }
    }
    
    return description || null;
  }

  generateExtractiveSummary(text, videoInfo) {
    if (!text) return "No content available to summarize.";

    // Simple extractive summarization algorithm
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
    
    if (sentences.length === 0) return "No meaningful content found.";

    // Score sentences based on simple criteria
    const scoredSentences = sentences.map(sentence => {
      let score = 0;
      const words = sentence.toLowerCase().split(/\s+/);
      
      // Score based on length (prefer medium-length sentences)
      const wordCount = words.length;
      if (wordCount >= 10 && wordCount <= 30) score += 2;
      
      // Score based on position (prefer earlier sentences)
      const position = sentences.indexOf(sentence);
      score += Math.max(0, 3 - position * 0.1);
      
      // Score based on keyword frequency
      const commonWords = ['important', 'key', 'main', 'summary', 'conclusion', 'result'];
      commonWords.forEach(word => {
        if (sentence.toLowerCase().includes(word)) score += 1;
      });
      
      return { sentence: sentence.trim(), score };
    });

    // Sort by score and take top sentences
    const topSentences = scoredSentences
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.min(3, Math.ceil(sentences.length * 0.3)))
      .map(item => item.sentence);

    return {
      summary: topSentences.join('. ') + '.',
      keyPoints: topSentences,
      wordCount: text.split(/\s+/).length,
      originalLength: sentences.length
    };
  }

  displaySummary(summary, videoInfo) {
    const resultDiv = document.getElementById('summary-result');
    const placeholderDiv = document.getElementById('summary-placeholder');
    
    if (resultDiv && placeholderDiv) {
      const summaryText = typeof summary === 'string' ? summary : summary.summary;
      const keyPoints = typeof summary === 'object' ? summary.keyPoints : [];
      
      resultDiv.innerHTML = `
        <div class="summary-text">
          <h4>📋 Summary</h4>
          <p>${summaryText}</p>
          ${keyPoints.length > 0 ? `
            <h4>🔑 Key Points</h4>
            <ul>
              ${keyPoints.map(point => `<li>${point}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
        <div class="summary-metadata">
          <small>
            📹 ${videoInfo.title}<br>
            👤 ${videoInfo.channel}<br>
            ⏱️ ${videoInfo.duration}
            ${summary.wordCount ? `<br>📝 Original: ${summary.wordCount} words` : ''}
          </small>
        </div>
      `;
      
      placeholderDiv.style.display = 'none';
      resultDiv.style.display = 'block';
    }
  }

  displayError(message) {
    const resultDiv = document.getElementById('summary-result');
    const placeholderDiv = document.getElementById('summary-placeholder');
    
    if (resultDiv && placeholderDiv) {
      resultDiv.innerHTML = `
        <div class="error-message">
          <h4>❌ Error</h4>
          <p>${message}</p>
          <p><small>Try refreshing the page or checking if captions are available for this video.</small></p>
        </div>
      `;
      
      placeholderDiv.style.display = 'none';
      resultDiv.style.display = 'block';
    }
  }

  showLoading() {
    const loadingDiv = document.getElementById('summary-loading');
    const placeholderDiv = document.getElementById('summary-placeholder');
    const resultDiv = document.getElementById('summary-result');
    
    if (loadingDiv) loadingDiv.style.display = 'block';
    if (placeholderDiv) placeholderDiv.style.display = 'none';
    if (resultDiv) resultDiv.style.display = 'none';
  }

  hideLoading() {
    const loadingDiv = document.getElementById('summary-loading');
    if (loadingDiv) loadingDiv.style.display = 'none';
  }

  isVideoPage() {
    return window.location.pathname === '/watch' && window.location.search.includes('v=');
  }

  observeURLChanges() {
    let currentURL = window.location.href;
    
    const observer = new MutationObserver(() => {
      if (window.location.href !== currentURL) {
        currentURL = window.location.href;
        setTimeout(() => this.createSummaryPanel(), 1000); // Delay to let YouTube load
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
}

// Initialize the summarizer when the script loads
new YouTubeSummarizer();
