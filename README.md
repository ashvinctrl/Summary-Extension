# Summary Extension

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Chrome Extension](https://img.shields.io/badge/Chrome_Extension-4285F4?style=flat-square&logo=google-chrome&logoColor=white)](https://developer.chrome.com/docs/extensions/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

Chrome extension that summarizes any web page with one click — extracts the main content and condenses it into a short summary and key points directly in the browser, no external service required.

## Features

- **One-click summarization** — works on articles, blog posts, documentation, and news pages
- **Key points extraction** — surfaces the most important sentences alongside the full summary
- **YouTube transcript support** — extracts captions from YouTube videos when available
- **Inline UI** — summary panel appears alongside the page content, no tab switching
- **Dark mode** — adapts to the browser's preferred color scheme
- **Persistent settings** — auto-summarize toggle and display preferences saved via `chrome.storage`

## Installation (development)

1. Clone the repository
   ```bash
   git clone https://github.com/ashvinctrl/Summary-Extension.git
   ```
2. Open `chrome://extensions/` in Chrome
3. Enable **Developer mode** (toggle top-right)
4. Click **Load unpacked** and select the cloned folder
5. The extension icon appears in your browser toolbar

## Usage

1. Navigate to any article or YouTube video
2. Click the extension icon to open the popup, or find the **Summary** panel injected into the page
3. Click **Generate Summary**
4. Read the condensed summary and key points

## How it works

The extension runs entirely client-side:

1. `content.js` extracts the page's main text using DOM traversal (falls back to `document.body.innerText`)
2. For YouTube, it scrapes the transcript track from the player API
3. The text is scored sentence-by-sentence using TF-IDF-style frequency analysis
4. The top-ranked sentences are assembled into the summary and key points list
5. Results are injected into the page DOM and also displayed in `popup.html`

## File structure

```
manifest.json     Extension manifest (Manifest V3)
content.js        Page content extraction and summary injection
background.js     Service worker — handles extension lifecycle
popup.html        Toolbar popup UI
popup.js          Popup logic and settings management
styles.css        Panel and popup styling
icons/            Extension icons (16, 48, 128 px)
```

## Permissions

| Permission | Reason |
|---|---|
| `activeTab` | Read content from the current tab |
| `storage` | Persist user preferences |
| `scripting` | Inject content scripts on demand |
| `https://www.youtube.com/*` | Access YouTube transcript data |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Test in both Chrome and a Chromium-based browser before opening a PR
4. Submit a pull request

## License

MIT
