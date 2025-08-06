// Popup script for the YouTube Summarizer extension
document.addEventListener('DOMContentLoaded', function() {
  // Load saved settings
  loadSettings();
  
  // Setup event listeners
  setupEventListeners();
});

function loadSettings() {
  chrome.storage.sync.get({
    autoSummarize: false,
    showKeyPoints: true,
    darkMode: false
  }, function(settings) {
    document.getElementById('autoSummarize').classList.toggle('active', settings.autoSummarize);
    document.getElementById('showKeyPoints').classList.toggle('active', settings.showKeyPoints);
    document.getElementById('darkMode').classList.toggle('active', settings.darkMode);
  });
}

function setupEventListeners() {
  // Toggle switches
  const toggles = document.querySelectorAll('.toggle');
  toggles.forEach(toggle => {
    toggle.addEventListener('click', function() {
      this.classList.toggle('active');
      saveSettings();
    });
  });
  
  // Open YouTube button
  document.getElementById('openYoutube').addEventListener('click', function() {
    chrome.tabs.create({url: 'https://www.youtube.com'});
    window.close();
  });
}

function saveSettings() {
  const settings = {
    autoSummarize: document.getElementById('autoSummarize').classList.contains('active'),
    showKeyPoints: document.getElementById('showKeyPoints').classList.contains('active'),
    darkMode: document.getElementById('darkMode').classList.contains('active')
  };
  
  chrome.storage.sync.set(settings, function() {
    console.log('Settings saved');
  });
  
  // Send message to content script about settings change
  chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    if (tabs[0] && tabs[0].url.includes('youtube.com')) {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'settingsChanged',
        settings: settings
      });
    }
  });
}
