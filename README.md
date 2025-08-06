# YouTube Video Summarizer Extension

A Chrome/Firefox browser extension that automatically summarizes YouTube videos and displays the summary alongside the video content.

## Features

- 📝 **Automatic Video Summarization**: Extract key information from YouTube videos
- 🔑 **Key Points Extraction**: Highlight the most important parts of the video
- 🎨 **Clean UI Integration**: Seamlessly integrates with YouTube's interface
- ⚙️ **Customizable Settings**: Control auto-summarization and display preferences
- 🌙 **Dark Mode Support**: Adapts to your preferred theme
- 📱 **Responsive Design**: Works on different screen sizes

## Installation

### Method 1: Load as Unpacked Extension (Development)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked" and select the extension folder
4. The extension will appear in your browser toolbar

### Method 2: Firefox Installation

1. Open Firefox and navigate to `about:debugging`
2. Click "This Firefox"
3. Click "Load Temporary Add-on"
4. Select the `manifest.json` file from the extension folder

## Usage

1. **Navigate to YouTube**: Go to any YouTube video page
2. **Find the Summary Panel**: Look for the "📝 Video Summary" panel on the right side of the video
3. **Generate Summary**: Click the "Generate Summary" button
4. **View Results**: The extension will analyze the video and display:
   - A concise summary of the video content
   - Key points extracted from the video
   - Video metadata (title, channel, duration)

## How It Works

The extension uses several techniques to generate summaries:

1. **Content Extraction**: Attempts to extract captions/transcripts from YouTube videos
2. **Text Processing**: Analyzes the extracted text using natural language processing
3. **Extractive Summarization**: Identifies and ranks the most important sentences
4. **Key Point Extraction**: Highlights critical information and main topics

## Settings

Access the settings through the extension popup:

- **Auto-summarize**: Automatically generate summaries when videos load
- **Show key points**: Display extracted key points alongside the summary
- **Dark mode**: Toggle dark theme support

## Technical Details

### Files Structure

```
├── manifest.json          # Extension configuration
├── content.js             # Main content script for YouTube integration
├── background.js          # Background service worker
├── popup.html             # Extension popup interface
├── popup.js               # Popup functionality
├── styles.css             # UI styling
├── icons/                 # Extension icons
└── README.md              # This file
```

### Permissions Required

- `activeTab`: Access to the current YouTube tab
- `storage`: Save user preferences
- `scripting`: Inject content scripts
- `https://www.youtube.com/*`: Access to YouTube pages

## Limitations

- **Caption Dependency**: Summarization quality depends on available captions/transcripts
- **Language Support**: Currently optimized for English content
- **API Limitations**: Uses basic extractive summarization (can be enhanced with AI APIs)
- **YouTube Changes**: May require updates if YouTube changes its interface

## Future Enhancements

- 🤖 **AI Integration**: Connect with OpenAI, Google Cloud, or other AI services for better summaries
- 🌍 **Multi-language Support**: Support for videos in different languages
- 💾 **Summary History**: Save and manage previous summaries
- 📊 **Analytics**: Track summarization statistics
- 🔗 **Export Options**: Export summaries to various formats
- 🎯 **Topic Classification**: Categorize videos by topic/subject

## Development

### Setup Development Environment

1. Clone or download the extension files
2. Make sure you have a modern web browser (Chrome/Firefox)
3. Follow the installation instructions above for development mode

### Customization

#### Adding AI-Powered Summarization

To integrate with AI services like OpenAI:

```javascript
// In content.js, replace the generateExtractiveSummary method
async generateAISummary(text) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_API_KEY',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [{
        role: 'user',
        content: `Summarize this video transcript: ${text}`
      }]
    })
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
}
```

#### Styling Customization

Modify `styles.css` to change the appearance:

```css
/* Custom color scheme */
.summarizer-header {
  background: linear-gradient(135deg, #your-color1, #your-color2);
}
```

## Troubleshooting

### Common Issues

1. **Extension doesn't appear**: Make sure developer mode is enabled
2. **No summary generated**: Check if the video has captions available
3. **Styling issues**: Clear browser cache and reload the extension
4. **Permission errors**: Ensure all required permissions are granted

### Debug Mode

Enable debug logging by opening browser developer tools (F12) and checking the console for error messages.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Disclaimer

This extension is for educational and personal use. It respects YouTube's terms of service and does not store or redistribute video content. All summarization is performed locally in the browser.
