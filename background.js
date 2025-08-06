// Background script for the YouTube Summarizer extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('YouTube Summarizer extension installed');
});

// Handle messages from content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSummary') {
    // Here you could implement API calls to external services
    // For now, we'll just acknowledge the message
    sendResponse({success: true});
  }
  
  if (request.action === 'saveSettings') {
    // Save user settings
    chrome.storage.sync.set(request.settings, () => {
      sendResponse({success: true});
    });
    return true; // Will respond asynchronously
  }
  
  if (request.action === 'getSettings') {
    // Get user settings
    chrome.storage.sync.get(null, (settings) => {
      sendResponse({settings: settings});
    });
    return true; // Will respond asynchronously
  }
});
