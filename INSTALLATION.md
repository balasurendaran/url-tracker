# Installation Guide for URL Tracker Extension

## Step-by-Step Installation Instructions

### For Chrome, Edge, Brave, and Chromium-based Browsers

#### Step 1: Navigate to Extensions Page

- Open your browser
- Type `chrome://extensions/` in the address bar and press Enter
  - For Edge: `edge://extensions/`
  - For Brave: `brave://extensions/`
  - Or click the browser menu (⋮) → **More tools** → **Extensions**

#### Step 2: Enable Developer Mode

- Look for a toggle switch labeled **"Developer mode"** in the top-right corner
- Click it to enable Developer mode (the toggle will turn blue/colored when enabled)

#### Step 3: Load the Extension

- Click on the **"Load unpacked"** button that appears on the left side
- A file picker window will open

#### Step 4: Select the Extension Folder

- Navigate to the location where you saved the `url-tracker-extension` folder
- Select the `url-tracker-extension` folder (not the files inside, but the folder itself)
- Click **"Select Folder"** or **"Open"**

#### Step 5: Verify Installation

- You should see "URL Tracker" appear in your extensions list
- The extension icon (a blue clock) should now appear in your browser's toolbar
- If you don't see the icon in the toolbar, click the puzzle piece icon (extensions) in the toolbar and pin "URL Tracker"

## Using the Extension

### First Time Setup

1. Click on the URL Tracker extension icon in your browser toolbar
2. Navigate to any website (e.g., https://www.google.com)
3. You'll see a blue badge with the number "1" on the extension icon
4. Refresh the page or navigate to the same URL again
5. The badge will now show "2"

### Testing Different Sites

1. Visit a JIRA page → Badge will show **blue** color (#0052CC)
2. Visit a Confluence page → Badge will show **green/teal** color (#00B8D9)
3. Visit any other site → Badge will show an **automatically generated unique color**

## Troubleshooting Installation

### Problem: "Load unpacked" button is not visible

**Solution**: Make sure Developer mode is enabled (toggle in top-right corner)

### Problem: "Manifest file is missing or unreadable"

**Solution**:

- Ensure you selected the `url-tracker-extension` folder itself
- Check that `manifest.json` is inside the selected folder
- Don't select the parent directory or individual files

### Problem: Extension icon doesn't appear in toolbar

**Solution**:

- Click the puzzle piece (extensions) icon in your browser toolbar
- Find "URL Tracker" in the list
- Click the pin icon to keep it in the toolbar

### Problem: Badge not showing visit counts

**Solution**:

- Refresh the page
- Navigate to a different URL and come back
- Check if the extension is enabled (toggle switch in chrome://extensions/)

### Problem: Badge shows "0" or doesn't increment

**Solution**:

- The extension tracks visits per URL (hostname + pathname)
- Different paths on the same domain have separate counters
- For example: `google.com/search` and `google.com/images` have separate counts
- Try visiting the exact same URL twice

## Uninstalling the Extension

### To Remove:

1. Go to `chrome://extensions/`
2. Find "URL Tracker" in the list
3. Click the **Remove** button
4. Confirm removal
5. All tracking data will be deleted

### To Disable Temporarily:

1. Go to `chrome://extensions/`
2. Find "URL Tracker" in the list
3. Toggle the extension off
4. Extension will be disabled but data will be preserved

## Checking Extension Status

### View All Tracked URLs

1. Go to `chrome://extensions/`
2. Find "URL Tracker"
3. Click on **"Service worker"** link
4. In the DevTools that opens:
   - Click **Application** tab
   - Expand **Storage** → **Local Storage**
   - Click on your extension ID
   - Look for `urlVisits` key to see all tracked URLs and counts

### View Console Logs

1. Go to `chrome://extensions/`
2. Find "URL Tracker"
3. Click on **"Service worker"** link
4. Click **Console** tab
5. You'll see logs like: `URL visited: example.com/page, Count: 3, Color: #0052CC`

## Permissions Explained

The extension requires these permissions:

- **storage**: To save and retrieve URL visit counts
- **tabs**: To track when tabs are updated or activated
- **activeTab**: To access information about the current active tab

All data is stored locally on your device and is never sent to any server.

## Updating the Extension

If you modify the extension files:

1. Go to `chrome://extensions/`
2. Find "URL Tracker"
3. Click the **refresh** icon (🔄) on the extension card
4. The extension will reload with your changes

## Next Steps

- Read the [README.md](README.md) for detailed features and customization options
- Customize colors by editing the `siteColors` object in `background.js`
- Add your own site color mappings for frequently visited sites

## Need Help?

If you encounter any issues not covered here:

1. Check the browser console for error messages (F12 → Console)
2. Try removing and reinstalling the extension
3. Ensure you're using a Chromium-based browser (Chrome, Edge, Brave, etc.)
