// Track URL visits and update badge count
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  // Only track when the tab has completed loading and has a URL
  if (changeInfo.status === 'complete' && tab.url) {
    await trackUrlVisit(tabId, tab.url);
  }
});

// Also track when a tab is activated (switched to)
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    if (tab.url) {
      await trackUrlVisit(activeInfo.tabId, tab.url);
    }
  } catch (error) {
    console.log('Error getting tab info:', error);
  }
});

// Color mapping for different sites
const siteColors = {
  'jira': '#0052CC',      // Blue for JIRA
  'confluence': '#00B8D9', // Green/Teal for Confluence
  'github': '#24292E',     // Dark for GitHub
  'google': '#4285F4',     // Google Blue
  'samsung': '#1428A0',    // Samsung Blue
  'default': '#FF6B35'     // Default orange color
};

// Get color based on hostname
function getColorForSite(hostname) {
  const hostnameLower = hostname.toLowerCase();
  
  for (const [site, color] of Object.entries(siteColors)) {
    if (site !== 'default' && hostnameLower.includes(site)) {
      return color;
    }
  }
  
  // Generate a consistent color based on hostname if no match
  let hash = 0;
  for (let i = 0; i < hostnameLower.length; i++) {
    hash = hostnameLower.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Convert hash to a nice color
  const h = Math.abs(hash) % 360;
  return `hsl(${h}, 70%, 50%)`;
}

async function trackUrlVisit(tabId, url) {
  try {
    // Get all current tabs to count actual duplicates
    const allTabs = await chrome.tabs.query({});
    const hostname = new URL(url).hostname;
    const currentUrl = hostname + new URL(url).pathname;
    
    // Count how many tabs currently have this URL
    let actualCount = 0;
    const tabsWithSameUrl = [];
    
    allTabs.forEach(tab => {
      if (tab.url) {
        const tabUrl = new URL(tab.url).hostname + new URL(tab.url).pathname;
        if (tabUrl === currentUrl) {
          actualCount++;
          tabsWithSameUrl.push(tab);
        }
      }
    });
    
    // Get existing URL visit data from storage
    const data = await chrome.storage.local.get('urlVisits');
    const urlVisits = data.urlVisits || {};
    
    // Update with actual current count (not historical maximum)
    urlVisits[currentUrl] = actualCount;
    
    // Save updated data
    await chrome.storage.local.set({ urlVisits });
    
    const badgeColor = getColorForSite(hostname);
    const badgeText = actualCount > 1 ? actualCount.toString() : '';
    
    // Update badges for ALL tabs with this URL (not just the triggered one)
    for (const tab of tabsWithSameUrl) {
      try {
        chrome.action.setBadgeText({
          text: badgeText,
          tabId: tab.id
        });
        
        chrome.action.setBadgeBackgroundColor({
          color: badgeColor,
          tabId: tab.id
        });
      } catch (badgeError) {
        // Tab might not exist anymore, skip it
        console.log('Badge update failed for tab', tab.id, ':', badgeError.message);
        continue;
      }
      
      // Send message to content script to show/hide banner
      try {
        await chrome.tabs.sendMessage(tab.id, {
          action: actualCount > 1 ? 'showDuplicateBanner' : 'hideDuplicateBanner',
          count: actualCount,
          color: badgeColor
        });
      } catch (messageError) {
        // Content script might not be loaded yet, that's okay
        console.log('Content script not ready yet for tab', tab.id, ':', messageError.message);
      }
    }
    
    console.log(`URL visited: ${currentUrl}, Actual tabs: ${actualCount}, Badge: ${badgeText}, Color: ${badgeColor}`);
  } catch (error) {
    console.error('Error tracking URL visit:', error);
  }
}

// Clear tracking data on extension uninstall or install
chrome.runtime.onInstalled.addListener(async () => {
  // Reset storage on fresh install
  await chrome.storage.local.clear();
  console.log('URL Tracker extension installed - storage cleared');
  
  // Update badges and banners for all existing tabs
  const tabs = await chrome.tabs.query({});
  for (const tab of tabs) {
    if (tab.url) {
      // Small delay to ensure content scripts are loaded
      setTimeout(async () => {
        await trackUrlVisit(tab.id, tab.url);
      }, 100);
    }
  }
});

// Also update badges when extension starts (for background service worker restarts)
chrome.runtime.onStartup.addListener(async () => {
  const tabs = await chrome.tabs.query({});
  for (const tab of tabs) {
    if (tab.url) {
      await trackUrlVisit(tab.id, tab.url);
    }
  }
});

// When a tab is closed, update banners for remaining tabs with the same URL
chrome.tabs.onRemoved.addListener(async (tabId, removeInfo) => {
  try {
    // Get all tabs to update counts for duplicates
    const allTabs = await chrome.tabs.query({});
    const urlMap = new Map();
    
    // Count tabs by URL
    allTabs.forEach(tab => {
      if (tab.url) {
        const url = new URL(tab.url).hostname + new URL(tab.url).pathname;
        if (!urlMap.has(url)) {
          urlMap.set(url, []);
        }
        urlMap.get(url).push(tab);
      }
    });
    
    // Update badges and banners for URLs with multiple tabs
    for (const [url, tabs] of urlMap) {
      if (tabs.length > 1) {
        const hostname = new URL(tabs[0].url).hostname;
        const badgeColor = getColorForSite(hostname);
        const actualCount = tabs.length;
        
        // Update each tab with this URL
        for (const tab of tabs) {
          // Update badge
          try {
            chrome.action.setBadgeText({
              text: actualCount.toString(),
              tabId: tab.id
            });
          } catch (badgeError) {
            console.log('Badge update failed for tab', tab.id, ':', badgeError.message);
            continue;
          }
          
          // Update banner
          try {
            await chrome.tabs.sendMessage(tab.id, {
              action: 'showDuplicateBanner',
              count: actualCount,
              color: badgeColor
            });
          } catch (messageError) {
            console.log('Content script not ready for tab', tab.id);
          }
        }
      } else if (tabs.length === 1) {
        // Only one tab left, hide banner and clear badge
        try {
          await chrome.tabs.sendMessage(tabs[0].id, {
            action: 'hideDuplicateBanner'
          });
        } catch (messageError) {
          console.log('Content script not ready for tab', tabs[0].id);
        }
        
        // Clear the badge for single tabs (show empty or "1" if you prefer)
        try {
          chrome.action.setBadgeText({
            text: '',  // Clear badge for single tabs
            tabId: tabs[0].id
          });
        } catch (badgeError) {
          console.log('Badge clear failed for tab', tabs[0].id, ':', badgeError.message);
        }
      }
    }
  } catch (error) {
    console.error('Error updating after tab removal:', error);
  }
});
