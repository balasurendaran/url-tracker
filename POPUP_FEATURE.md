# Popup Feature - Duplicate Tab Manager

## Overview

Click the extension icon to open a popup that shows all your duplicate tabs in an organized list. Easily switch to or close duplicate tabs with one click!

## How to Use

### Open the Popup
1. Click the URL Tracker extension icon in your browser toolbar
2. A popup window will appear showing all duplicate tabs

### Popup Layout

```
┌─────────────────────────────────────┐
│     🔄 Duplicate Tabs                │ ← Header
│  Click tab to open • Click × to close │
├─────────────────────────────────────┤
│ 🔍 [Search tabs...]        [🔄]    │ ← Search & Refresh
├─────────────────────────────────────┤
│                                     │
│  google.com               3 visits  │ ← URL Group
│  ┌───────────────────────────────┐ │
│  │ https://google.com       [×]  │ │ ← Tab Item
│  │ Google                         │ │
│  │ Tab ID: 12345              👁️ │ │    (Click to open)
│  └───────────────────────────────┘ │
│  ┌───────────────────────────────┐ │
│  │ https://google.com       [×]  │ │ ← Tab Item
│  │ Google Search                 │ │
│  │ Tab ID: 12346                  │ │
│  └───────────────────────────────┘ │
│                                     │
│  jira.example.com         2 visits  │
│  ┌───────────────────────────────┐ │
│  │ https://jira.example.com/...  │ │
│  │ JIRA-1234                     │ │
│  │ Tab ID: 12347              👁️ │ │
│  └───────────────────────────────┘ │
│  ┌───────────────────────────────┐ │
│  │ https://jira.example.com/...  │ │
│  │ JIRA-1234                     │ │
│  │ Tab ID: 12348                  │ │
│  └───────────────────────────────┘ │
│                                     │
├─────────────────────────────────────┤
│        🗑️ Clear All Data             │ ← Clear Data Button
└─────────────────────────────────────┘
```

## Features

### 1. 🔄 Header
- Shows the extension name and icon
- Brief instructions on how to use
- Gradient background for visual appeal

### 2. 🔍 Search Bar
- **Search tabs** by URL, title, or domain
- Real-time filtering as you type
- Helps find specific duplicates quickly

### 3. 🔄 Refresh Button
- Reload the tab list manually
- Useful if tabs changed recently
- Automatically updates when tabs open/close

### 4. 📋 Tab List

#### URL Groups
Duplicate tabs are grouped by URL/hostname:
- **Google.com** - Shows all Google tabs
- **JIRA** - Shows all JIRA tabs
- **Confluence** - Shows all Confluence tabs
- And more!

Each group shows:
- **Hostname** (e.g., google.com)
- **Visit count** (e.g., "3 visits")
- **Color-coded badge**:
  - Blue: First visit
  - Red: Duplicate visits (2+)

#### Tab Items
Each tab shows:
- **Full URL** - Clickable to switch to this tab
- **Page title** - Shows tab title
- **Tab ID** - Internal browser tab ID
- **👁️ Active indicator** - Shows if currently active
- **× Close button** - Click to close this specific tab

### 5. 🗑️ Clear Data Button
- **Clears all tracking data**
- Resets visit counts to 0
- Confirmation dialog before clearing
- Useful for starting fresh

## Interactions

### Open a Tab
1. Click on any tab item (not the × button)
2. The tab becomes active
3. Browser focuses on that tab
4. Popup closes automatically

### Close a Tab
1. Click the **×** button on a tab item
2. Tab closes immediately
3. Popup refreshes to show updated list
4. Visit count updates

### Search Tabs
1. Type in the search box
2. List filters in real-time
3. Search matches:
   - URL
   - Page title
   - Domain name

### Refresh List
1. Click the **🔄** refresh button
2. Reloads all tabs and data
3. Useful after opening/closing tabs manually

### Clear Data
1. Click **🗑️ Clear All Data**
2. Confirm the action
3. All visit counts reset to 0
4. Badge on extension icon clears

## Visual Indicators

### Tab States

**Active Tab** (currently viewing):
```
┌───────────────────────────────┐
│ Background: Light blue        │
│ Left border: Thicker          │
│ Shows: 👁️ Active              │
└───────────────────────────────┘
```

**Inactive Tab**:
```
┌───────────────────────────────┐
│ Background: White             │
│ Left border: Standard         │
│ No active indicator           │
└───────────────────────────────┘
```

### Visit Count Badges

**First Visit** (Blue):
```
[ 1 visits ] ← Blue background
```

**Duplicate** (Red):
```
[ 3 visits ] ← Red background
```

## Use Cases

### Scenario 1: Clean Up Duplicate Google Tabs
```
1. Open extension popup
2. See: google.com (5 visits)
3. Review each Google tab
4. Close unneeded ones with × button
5. Keep only the one you need
6. Click to open the kept tab
```

### Scenario 2: Find a Specific JIRA Ticket
```
1. Type "JIRA-1234" in search
2. See only matching tabs
3. Click the one you want
4. It becomes active immediately
```

### Scenario 3: Review All Confluence Pages
```
1. Search "confluence"
2. See all Confluence duplicates
3. Close outdated versions
4. Keep current documentation
```

### Scenario 4: Reset Tracking Data
```
1. Click "🗑️ Clear All Data"
2. Confirm action
3. All visit counts reset
4. Start fresh tracking
```

## Benefits

### 🎯 Easy Tab Management
- **See all duplicates at once**
- **Close tabs with one click**
- **Switch to tabs instantly**
- **No more hunting through tabs**

### 🔍 Quick Search
- **Find tabs by URL**
- **Search by page title**
- **Filter by domain**
- **Real-time results**

### 📊 Visual Organization
- **Grouped by website**
- **Color-coded badges**
- **Active tab indicators**
- **Clear layout**

### ⚡ Fast Performance
- **Instant updates**
- **No page reloads needed**
- **Smooth animations**
- **Responsive design**

## Keyboard Shortcuts

Currently not implemented, but planned for future:
- `Ctrl/Cmd + F` - Focus search box
- `Arrow keys` - Navigate tabs
- `Enter` - Open selected tab
- `Delete` - Close selected tab

## Advanced Features

### Multiple Windows
The popup shows tabs from **all open windows**, not just the current one. This helps you find duplicates across different browser windows.

### Real-time Updates
The popup automatically updates when:
- New tabs are opened
- Tabs are closed
- Tabs are activated
- Visit counts change

### Persistent Search
Your search term is preserved until you clear it manually. This is useful when you're looking for specific tabs across multiple actions.

## Troubleshooting

### Popup Shows "No Duplicate Tabs Found"

**Cause**: You don't have any duplicate tabs open

**Solution**: 
- This is normal if all your tabs are unique
- Open a tab you already have open to create a duplicate
- Refresh the popup after opening duplicates

### Popup Doesn't Open

**Cause**: Extension not loaded or disabled

**Solution**:
1. Check `chrome://extensions/`
2. Make sure URL Tracker is enabled
3. Reload the extension if needed

### Tabs Don't Close

**Cause**: Tab might be protected or busy

**Solution**:
1. Try closing manually in the browser
2. Refresh the popup and try again
3. Check if tab has unsaved changes

### List Doesn't Update

**Cause**: Popup might be using cached data

**Solution**:
1. Click the 🔄 refresh button
2. Close and reopen the popup
3. Check browser console for errors

### Search Not Working

**Cause**: JavaScript error or popup issue

**Solution**:
1. Reload the extension
2. Check browser console for errors (F12)
3. Reinstall the extension if needed

## Tips and Best Practices

### Tip 1: Regular Cleanup
```
1. Open popup daily or weekly
2. Review duplicate tabs
3. Close unnecessary ones
4. Keep your browser organized
```

### Tip 2: Use Search Effectively
```
1. Type part of URL or title
2. Start with domain name (e.g., "jira")
3. Narrow down with specific terms
4. Switch to tabs from search results
```

### Tip 3: Close Tabs Strategically
```
1. Keep the most recent version
2. Close older duplicates
3. Keep tabs with unsaved work
4. Close tabs you don't need
```

### Tip 4: Monitor Visit Counts
```
1. High visit counts = frequently used
2. Consider bookmarking these pages
3. Low visit counts = rarely used
4. Safe to close these duplicates
```

## Privacy and Security

### Data Storage
- **All data stored locally** in Chrome storage
- **No data sent to servers**
- **No tracking of browsing history**
- **Visit counts persist on your device only**

### Permissions
The popup uses these permissions:
- `tabs` - To query and manage tabs
- `storage` - To read/write visit data
- `activeTab` - To detect current active tab

### Content Security
- Popup runs in isolated environment
- Cannot access page content
- Only manages browser tabs
- Safe and secure

## Future Enhancements

Planned features for future releases:
- [ ] Keyboard shortcuts for navigation
- [ ] Bulk close all duplicates for a URL
- [ ] Export/visit count data
- [ ] Custom tab groups
- [ ] Statistics dashboard
- [ ] Dark mode theme
- [ ] Sorting options (by date, visits, etc.)
- [ ] Filter by window

## Summary

The popup feature provides a powerful, easy-to-use interface for managing duplicate tabs:

✅ **See all duplicates** - Organized by website
✅ **Switch to tabs** - Click to activate
✅ **Close tabs** - One-click closure
✅ **Search** - Find tabs quickly
✅ **Refresh** - Get latest data
✅ **Clear data** - Reset tracking

Just click the extension icon to open the popup and start managing your duplicate tabs!