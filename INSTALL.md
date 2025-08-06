# Installation and Setup Guide

## Quick Start

### For Chrome/Chromium Browsers

1. **Download the Extension**
   - Ensure all files are in the "Summarizer Extension" folder

2. **Open Chrome Extensions Page**
   - Type `chrome://extensions/` in your address bar
   - Or go to Chrome Menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top right corner

4. **Load the Extension**
   - Click "Load unpacked" button
   - Navigate to and select the "Summarizer Extension" folder
   - Click "Select Folder"

5. **Verify Installation**
   - You should see the "YouTube Video Summarizer" extension in your extensions list
   - The extension icon should appear in your browser toolbar

### For Firefox

1. **Open Firefox Debug Page**
   - Type `about:debugging` in your address bar

2. **Load Temporary Add-on**
   - Click "This Firefox" in the left sidebar
   - Click "Load Temporary Add-on..."
   - Navigate to the extension folder and select `manifest.json`

## Using the Extension

### Step 1: Navigate to YouTube
- Go to `https://www.youtube.com`
- Open any video

### Step 2: Find the Summary Panel
- Look for the "📝 Video Summary" panel
- It will appear on the right side of the video (desktop) or below the video (mobile)

### Step 3: Generate Summary
- Click the "Generate Summary" button
- Wait for the analysis to complete
- View the generated summary and key points

## Settings Configuration

### Access Settings
- Click the extension icon in your browser toolbar
- The popup will show available settings

### Available Options
- **Auto-summarize**: Automatically generate summaries when videos load
- **Show key points**: Display extracted key points alongside summary
- **Dark mode**: Enable dark theme for the summary panel

## Troubleshooting

### Extension Not Visible
```
Problem: Extension doesn't appear after installation
Solution: 
1. Refresh the extensions page (chrome://extensions/)
2. Make sure "Developer mode" is enabled
3. Try reloading the extension
```

### Summary Panel Not Appearing
```
Problem: No summary panel on YouTube videos
Solution:
1. Refresh the YouTube page
2. Make sure you're on a video page (URL contains /watch?v=)
3. Check browser console for errors (F12)
```

### No Summary Generated
```
Problem: Clicking "Generate Summary" shows error
Solution:
1. Check if video has captions/subtitles available
2. Try a different video
3. Check internet connection
```

### Permission Issues
```
Problem: Extension can't access YouTube
Solution:
1. Check that host permissions are granted
2. Reload the extension
3. Clear browser cache
```

## Browser Compatibility

### Supported Browsers
- ✅ Google Chrome (88+)
- ✅ Microsoft Edge (88+)
- ✅ Chromium-based browsers
- ✅ Firefox (85+)

### Not Supported
- ❌ Internet Explorer
- ❌ Safari (requires different manifest format)

## Development Setup

### Prerequisites
- Modern web browser
- Text editor (VS Code recommended)
- Basic knowledge of JavaScript/HTML/CSS

### File Structure
```
Summarizer Extension/
├── manifest.json       # Extension configuration
├── content.js          # Main functionality
├── background.js       # Background processes
├── popup.html          # Settings popup
├── popup.js            # Popup functionality
├── styles.css          # UI styling
├── icons/              # Extension icons (optional)
├── README.md           # Documentation
└── INSTALL.md          # This file
```

### Making Changes
1. Edit the relevant files
2. Go to `chrome://extensions/`
3. Click the refresh icon on your extension
4. Test changes on YouTube

## Advanced Configuration

### Adding Custom API Integration

To integrate with AI services (like OpenAI), modify `content.js`:

```javascript
// Add your API configuration
const API_CONFIG = {
  openai: {
    apiKey: 'your-api-key-here',
    endpoint: 'https://api.openai.com/v1/chat/completions'
  }
};
```

### Customizing Appearance

Edit `styles.css` to change colors, fonts, or layout:

```css
/* Change header colors */
.summarizer-header {
  background: linear-gradient(135deg, #your-color1, #your-color2);
}

/* Adjust panel width */
#youtube-summarizer-panel {
  max-width: 400px; /* Adjust as needed */
}
```

## Security Notes

- The extension only accesses YouTube pages you visit
- No data is sent to external servers (unless you add API integrations)
- All processing happens locally in your browser
- Settings are stored locally using Chrome's storage API

## Getting Help

### Common Resources
- Browser developer tools (F12) for debugging
- Chrome extension documentation
- MDN Web Docs for web technologies

### Reporting Issues
If you encounter problems:
1. Check the browser console for error messages
2. Verify all files are present in the extension folder
3. Ensure you're using a supported browser version
4. Try disabling other extensions to check for conflicts

## Uninstalling

### Chrome
1. Go to `chrome://extensions/`
2. Find "YouTube Video Summarizer"
3. Click "Remove"

### Firefox
1. Go to `about:addons`
2. Find the extension
3. Click "Remove"

---

**Note**: This extension is for educational and personal use. Make sure to comply with YouTube's terms of service and any applicable regulations in your region.
