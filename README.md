# URL Tracker Extension

A browser extension that tracks how many times you visit the same URL and displays a badge with the visit count. Different sites get different badge colors for easy identification.

## Features

- 📊 Tracks URL visits and displays a counter badge
- 🎨 Different colors for different sites:
  - **JIRA**: Blue (#0052CC)
  - **Confluence**: Green/Teal (#00B8D9)
  - **GitHub**: Dark (#24292E)
  - **Google**: Blue (#4285F4)
  - **Samsung**: Blue (#1428A0)
  - **Other sites**: Automatically generated unique colors
- 💾 Visit counts persist across browser sessions
- 🔢 Badge increments with each visit to the same URL

## Installation

### Chrome/Edge/Brave

1. Open your browser and navigate to `chrome://extensions/`
2. Enable **Developer mode** toggle in the top right corner
3. Click the **Load unpacked** button
4. Select the `url-tracker-extension` folder
5. The extension is now installed!

## How It Works

1. **Tracking**: The extension automatically tracks each page load and tab switch
2. **Counting**: It increments the counter for each unique URL (hostname + pathname)
3. **Display**: Shows the visit count as a badge on the extension icon
4. **Coloring**: Different sites get different colors based on their hostname
5. **Persistence**: All data is saved locally using Chrome's storage API

## Usage

Once installed:

- Browse to any website
- The extension badge will show "1" on your first visit
- Navigate to the same URL again, and the badge will show "2"
- Each visit to the same URL increments the counter
- Different sites will have different badge colors

## Viewing Visit History

To see all tracked URLs and their visit counts:

1. Open the browser console (F12 or Cmd+Option+I)
2. Check the console logs for visit information
3. Or inspect the local storage at `chrome://extensions/` → Service worker → Storage

## Resetting Data

To clear all visit tracking data:

1. Go to `chrome://extensions/`
2. Find the URL Tracker extension
3. Click the **Remove** button and reinstall
4. Or open the extension's service worker and run:
   ```javascript
   chrome.storage.local.clear()
   ```

## Customization

### Adding Custom Colors

Edit `background.js` and modify the `siteColors` object:

```javascript
const siteColors = {
  jira: "#0052CC",
  confluence: "#00B8D9",
  "your-site": "#YOUR_COLOR", // Add your custom mapping
  default: "#FF6B35",
}
```

### Changing Badge Text Color

The badge text color is automatically adjusted for readability by the browser. You cannot change it programmatically.

## Technical Details

- **Manifest Version**: 3
- **Permissions**: `storage`, `tabs`, `activeTab`
- **Background Service Worker**: Handles all tracking logic
- **Storage**: Uses `chrome.storage.local` for data persistence

## Development

### File Structure

```
url-tracker-extension/
├── manifest.json          # Extension configuration
├── background.js          # Main tracking logic
├── icons/
│   └── icon.svg          # Extension icon
└── README.md             # This file
```

### Key Functions

- `trackUrlVisit(tabId, url)`: Main tracking function that increments counters
- `getColorForSite(hostname)`: Returns appropriate badge color for a site
- `chrome.tabs.onUpdated`: Listens for page loads
- `chrome.tabs.onActivated`: Listens for tab switches

## Troubleshooting

**Badge not showing?**

- Refresh the page
- Check if the extension is enabled in `chrome://extensions/`

**Wrong color?**

- The color is based on the hostname
- Custom site colors are checked first, then a hash-based color is generated

**Count not incrementing?**

- The counter is per URL (hostname + pathname)
- Different paths on the same domain have separate counters
- Check the browser console for error messages

## License

MIT License - Feel free to modify and use as needed!
