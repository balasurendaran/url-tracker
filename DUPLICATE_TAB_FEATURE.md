# Duplicate Tab Highlighting Feature

## Overview

The extension now highlights duplicate tabs directly on the page with a colored banner, making it easy to identify which tabs have the same URL.

## How It Works

### Visual Banner Indicator

When you open a tab that has been visited before, a **colorful banner** appears at the top of the page showing:

- 🔄 **Spinning icon** - Indicates this is a duplicate visit
- **"Duplicate Visit #X"** - Shows which visit number this is (2, 3, 4, etc.)
- **Close button (×)** - Click to hide the banner temporarily

### Banner Colors

The banner uses the same color coding as the extension badge:
- **JIRA**: Blue (#0052CC)
- **Confluence**: Green/Teal (#00B8D9)
- **GitHub**: Dark (#24292E)
- **Google**: Blue (#4285F4)
- **Samsung**: Blue (#1428A0)
- **Other sites**: Unique auto-generated colors

### When the Banner Shows

The banner appears when:
- ✅ Visit count is **2 or higher** (duplicate visits)
- ❌ Hidden when visit count is **1** (first visit)

## Visual Examples

### First Visit (No Banner)
```
┌─────────────────────────────────────┐
│                                     │
│  [Normal Google Homepage]           │
│                                     │
│                                     │
└─────────────────────────────────────┘
Extension Badge: 1
```

### Duplicate Visit #2 (Blue Banner)
```
┌─────────────────────────────────────┐
│ 🔄 Duplicate Visit #2         ×     │ ← Colored banner
│                                     │
│  [Google Homepage - shifted down]   │
│                                     │
│                                     │
└─────────────────────────────────────┘
Extension Badge: 2
```

### Duplicate Visit #3 (Blue Banner)
```
┌─────────────────────────────────────┐
│ 🔄 Duplicate Visit #3         ×     │ ← Colored banner
│                                     │
│  [Google Homepage - shifted down]   │
│                                     │
│                                     │
└─────────────────────────────────────┘
Extension Badge: 3
```

## Benefits

### 1. Easy Identification
- **At a glance**: See which tabs are duplicates
- **Color coding**: Different sites have different banner colors
- **Visit number**: Know exactly which duplicate this is

### 2. Tab Management
- **Find duplicates quickly**: Scan through tabs and look for banners
- **Close unnecessary tabs**: Keep only the ones you need
- **Organize workflow**: Group similar tasks

### 3. Productivity
- **Reduce clutter**: Close duplicate JIRA tickets
- **Clean workspace**: Keep only active Confluence pages
- **Focus better**: Don't get lost in multiple identical tabs

## Use Cases

### Scenario 1: Multiple JIRA Tickets
```
Tab 1: JIRA-1234 (First Visit)  → No banner
Tab 2: JIRA-1234 (Visit #2)     → Blue banner "Duplicate Visit #2"
Tab 3: JIRA-1234 (Visit #3)     → Blue banner "Duplicate Visit #3"

Action: Close Tab 3 (duplicate)
```

### Scenario 2: Documentation Research
```
Tab 1: Confluence Page A (Visit #1) → No banner
Tab 2: Confluence Page A (Visit #2) → Green banner "Duplicate Visit #2"

Action: Close Tab 2, already have it open
```

### Scenario 3: Google Searches
```
Tab 1: google.com/search?q=chrome (Visit #1) → No banner
Tab 2: google.com/search?q=chrome (Visit #2) → Blue banner
Tab 3: google.com/search?q=chrome (Visit #3) → Blue banner

Action: Keep Tab 1, close others
```

## Banner Features

### Animation
- **Slide down**: Banner smoothly slides in from top
- **Spinning icon**: 🔄 Rotates continuously to catch attention
- **Smooth transitions**: Professional appearance

### Interactivity
- **Close button**: Click × to hide the banner
- **Persists until reload**: Banner stays hidden until page refresh
- **Reappears on refresh**: If you refresh, banner comes back

### Color Matching
- Banner color matches extension badge color
- Consistent color scheme across the extension
- Gradient effect for modern look

## Page Impact

### Content Shift
- Pages are automatically pushed down by 60px when banner appears
- Prevents important content from being covered
- Content returns to normal when banner is hidden

### Compatibility
- Works on all websites (no URL restrictions)
- Doesn't interfere with page functionality
- Uses high z-index to stay on top

## Technical Details

### How It Works
1. **Background script** tracks URL visits
2. When visit count > 1, sends message to content script
3. **Content script** creates and displays the banner
4. Banner shows visit count and uses site-specific color

### Message Flow
```
Page Load
  ↓
Background Script: trackUrlVisit()
  ↓
Check visit count (1, 2, 3, etc.)
  ↓
If count > 1: Send 'showDuplicateBanner' message
  ↓
Content Script Receives Message
  ↓
Create Banner Element with count and color
  ↓
Append to Page → Banner Displays
```

## Customization

### Hide Banner Permanently for a Site
1. Click the × button to close the banner
2. Note: Banner will reappear on page reload
3. To disable completely, uninstall the extension

### Change Banner Colors
Edit the `siteColors` object in `background.js`:
```javascript
const siteColors = {
  'jira': '#0052CC',
  'confluence': '#00B8D9',
  // Add or modify colors here
  'your-site': '#YOUR_COLOR',
};
```

### Adjust Banner Style
Edit the CSS in `content.js` to change:
- Banner height
- Font size
- Colors
- Animations
- Position

## Troubleshooting

### Banner Not Showing

**Problem**: Extension badge shows count, but no banner appears

**Solutions**:
1. Refresh the page
2. Check if visit count is > 1 (first visits don't show banner)
3. Check browser console for errors (F12)
4. Reload the extension

**Check Console**:
```javascript
// In browser console (F12)
document.getElementById('url-tracker-duplicate-banner')
// Should return the banner element if it exists
```

### Banner Disappears

**Problem**: Banner shows briefly then disappears

**Cause**: You might have clicked the × button

**Solution**: Refresh the page to show the banner again

### Page Content Covered

**Problem**: Banner is covering important content

**Solution**: The extension automatically adds padding to push content down. If this doesn't work, click the × to hide the banner.

### Banner Wrong Color

**Problem**: Banner color doesn't match the site

**Cause**: Color is based on hostname matching

**Solution**: 
- Check if the URL contains the site name (e.g., "jira" in "jira.example.com")
- Custom colors are matched against hostname
- Unrecognized sites get auto-generated colors

## Performance

### Impact
- **Minimal**: Banner is lightweight HTML/CSS
- **No network requests**: All content is generated locally
- **Fast**: Immediate display when page loads

### Storage
- Banner doesn't use additional storage
- All data stored in `urlVisits` object
- Same storage as extension badge

## Privacy

### Data Collection
- **Zero data sent to servers**
- **All data stored locally** in Chrome storage
- **No tracking of browsing history**
- **Visit counts persist only on your device**

### Content Script
- Runs in the context of web pages
- Only reads URL from background script
- Doesn't access page content
- Doesn't send data anywhere

## Future Enhancements

Potential improvements (not yet implemented):
- [ ] Option to disable banner for specific sites
- [ ] Keyboard shortcut to toggle banner
- [ ] List all duplicates in extension popup
- [ ] One-click close duplicate tabs
- [ ] Highlight duplicate tabs in browser tab strip
- [ ] Customizable banner position (top/bottom)

## Feedback

If you have suggestions for improving the duplicate tab highlighting feature, please:
1. Check the console for any errors
2. Test with different websites
3. Report specific issues with reproduction steps

## Summary

The duplicate tab highlighting feature makes it easy to:
- ✅ Identify duplicate tabs at a glance
- ✅ See visit counts directly on the page
- ✅ Close unnecessary tabs
- ✅ Organize your browser workspace
- ✅ Improve productivity

Just reload the extension and start browsing - duplicate tabs will be highlighted automatically!