# TextBeam

**TextBeam** is a lightweight Chrome extension (Manifest V3) that highlights words you specify on any webpage. It runs entirely locally—no need to publish or install from the Chrome Web Store.

## Features

- **Unpacked Installation**: Load directly from source files, no marketplace required.
- **Global On/Off**: Toggle highlighting across all pages.
- **Case Sensitivity**: Choose between case-insensitive or case-sensitive matching.
- **Per-Word Controls**: Enable or disable highlighting for individual words.
- **Add/Remove Words**: Quickly add new words to highlight or remove unwanted ones.
- **Clear All**: Wipe the entire word list with one click.
- **Persistent Storage**: Your words and settings persist across browser restarts, thanks to `chrome.storage.sync`.
- **Bootstrap-Style UI**: A clean, responsive popup interface without the full Bootstrap library.

## Folder Structure

```
textbeam/
├── manifest.json          # Chrome extension manifest
├── popup.html             # Popup UI markup
├── popup.css              # Popup styles (Bootstrap-inspired)
├── popup.js               # Popup logic
├── content.js             # Content script for highlighting
├── styles.css             # Highlight span styles
└── icons/                 # (Optional) icon files
    ├── icon16.png
    ├── icon32.png
    ├── icon48.png
    └── icon128.png
```

## Installation (Unpacked)

1. **Clone or download** this repository:

   ```bash
   git clone https://github.com/chrishacia/textbeam.git
   ```

2. **Open Chrome** (or any Chromium-based browser).
3. Navigate to `chrome://extensions`.
4. **Enable Developer mode** (toggle in the top right).
5. Click **Load unpacked** and select the `textbeam/` folder.
6. You should now see **TextBeam** listed—click the puzzle-piece icon in the toolbar and pin it if desired.

*No need for signing, packing, or the Chrome Web Store!*

## Usage Examples

1. **Open any webpage**—for example, your favorite news site.
2. **Click the TextBeam icon** in the toolbar to open the popup.
3. **Toggle** the master switch to **Enable** highlighting.
4. **Enter a word** (e.g. `JavaScript`) in the input field and press **Enter** or click the ➕ button.
5. **See all occurrences** of “JavaScript” highlighted in yellow across the page.
6. Use the **Case Sensitive** toggle to switch between `js` matching `JS` vs. exact case.
7. To stop highlighting a specific word, click the 🟢/⚪ dot next to it.
8. Click **Clear All** to remove every word from the list.

\::: tip Your words and settings are saved to Chrome Sync; they’ll follow you across devices where you’re signed in. :::

## Customization

- **Icons**: Swap out the SVGs or PNGs in the `icons/` directory; update `manifest.json` accordingly.
- **Highlight Color**: Edit `styles.css` and change the `.highlight-extension { background-color: yellow; }` rule.
- **Run Timing**: In `manifest.json`, adjust `run_at` under `content_scripts` (`document_idle`, `document_end`, etc.).

## Troubleshooting

- **No highlights appearing?**

  - Make sure the extension is **enabled** in the popup.
  - Confirm you’re on a regular HTTP/HTTPS page (Chrome internal pages aren’t supported).
  - Check `chrome://extensions` and reload the extension.

- **Cannot load unpacked folder?**

  - Verify the path contains `manifest.json` at its root.
  - Ensure Developer mode is toggled on.

## Contributing

1. Fork the repo.
2. Create a branch: `git checkout -b feature/my-feature`.
3. Commit your changes: `git commit -am 'Add new feature'`.
4. Push to branch: `git push origin feature/my-feature`.
5. Open a pull request.

## License

MIT © Christopher Hacia
