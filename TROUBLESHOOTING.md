# Troubleshooting Guide - Badge Not Showing

## Issue: Badge is not appearing on the extension icon

I found and fixed a bug in the code! The issue was in the tab activation handler where an undefined variable was being used.

## How to Apply the Fix:

### Step 1: Reload the Extension
1. Go to `chrome://extensions/`
2. Find "URL Tracker" in the list
3. Click the **refresh icon (🔄)** on the extension card
4. Wait for the extension to reload

### Step 2: Test the Extension
1. Open a new tab
2. Navigate to any website (e.g., https://www.google.com)
3. You should now see a blue badge with the number "1" on the extension icon
4. Refresh the page - the badge should change to "2"
5. Open another Google tab - you should see the badge increment

### Step 3: Check for Existing Tabs
The extension will now automatically update badges for all existing tabs when reloaded:
- Open the extension popup by clicking on the extension icon
- Or refresh any existing Google tabs
- The badge should appear

## What Was Fixed:

**Bug #1 - Tab Activation Handler:**
```javascript
// BEFORE (incorrect):
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  await trackUrlVisit(tabId, tab.url);  // ❌ tabId is undefined!
});

// AFTER (fixed):
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  await trackUrlVisit(activeInfo.tabId, tab.url);  // ✅ Correct!
});
```

**Bug #2 - Missing Initial Badge Update:**
Added logic to update badges for all existing tabs when the extension is loaded or reloaded.

## If Badge Still Doesn't Show:

### Check 1: Extension is Enabled
1. Go to `chrome://extensions/`
2. Make sure the "URL Tracker" toggle is ON

### Check 2: Extension is Pinned to Toolbar
1. Look for a puzzle piece icon in your browser toolbar
2. Click it to see extensions
3. Find "URL Tracker" and click the pin icon to keep it visible

### Check 3: Check Console for Errors
1. Go to `chrome://extensions/`
2. Find "URL Tracker"
3. Click "Service worker" link
4. Click "Console" tab
5. Look for any red error messages

### Check 4: Clear Storage and Try Again
1. Go to `chrome://extensions/`
2. Find "URL Tracker"
3. Click "Service worker" link
4. In the console, type: `chrome.storage.local.clear()`
5. Press Enter
6. Reload the extension
7. Navigate to a new page

## Testing the Badge:

### Test 1: Same URL Multiple Times
1. Open Google: https://www.google.com
2. Badge should show "1"
3. Refresh the page - Badge should show "2"
4. Refresh again - Badge should show "3"

### Test 2: Different Google Pages
1. Open Google: https://www.google.com → Badge: "1"
2. Open Google Images: https://images.google.com → Badge: "1" (different URL)
3. Refresh Google Images → Badge: "2"
4. Go back to Google homepage → Badge: "3"

### Test 3: Multiple Tabs Same URL
1. Open Google in Tab 1 → Badge: "1"
2. Open Google in new Tab 2 → Badge: "2"
3. Open Google in new Tab 3 → Badge: "3"
4. Switch between tabs - each tab shows its visit count

## Expected Behavior:

For Google URLs, the badge should be **BLUE (#4285F4)** and show:
- First visit: "1"
- Second visit: "2"
- Third visit: "3"
- And so on...

The badge updates:
- When a page loads completely
- When you switch to a tab
- When the extension is reloaded

## Need More Help?

If the badge still doesn't appear after reloading:
1. Check the browser console (F12 → Console) for JavaScript errors
2. Try removing and reinstalling the extension completely
3. Make sure you're using Chrome, Edge, or Brave (Manifest V3 compatible)
4. Check that JavaScript is enabled in your browser