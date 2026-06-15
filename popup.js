// Popup JavaScript - manages duplicate tabs list
let allTabs = [];
let urlVisits = {};
let activeTabId = null;

// Color mapping for different sites
const siteColors = {
  'jira': '#0052CC',
  'confluence': '#00B8D9',
  'github': '#24292E',
  'google': '#4285F4',
  'samsung': '#1428A0',
  'default': '#FF6B35'
};

// Get color based on hostname
function getColorForSite(hostname) {
  const hostnameLower = hostname.toLowerCase();
  
  for (const [site, color] of Object.entries(siteColors)) {
    if (site !== 'default' && hostnameLower.includes(site)) {
      return color;
    }
  }
  
  return siteColors.default;
}

// Get domain from URL
function getDomain(url) {
  try {
    const hostname = new URL(url).hostname;
    return hostname;
  } catch {
    return url;
  }
}

// Get normalized URL for comparison
function getNormalizedUrl(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname + urlObj.pathname;
  } catch {
    return url;
  }
}

// Load all tabs and visit data
async function loadData() {
  try {
    // Load tabs
    const tabs = await chrome.tabs.query({});
    allTabs = tabs.filter(tab => tab.url && !tab.url.startsWith('chrome://'));
    
    // Get active tab
    const activeTabs = await chrome.tabs.query({ active: true, currentWindow: true });
    activeTabId = activeTabs.length > 0 ? activeTabs[0].id : null;
    
    // Load visit data
    const data = await chrome.storage.local.get('urlVisits');
    urlVisits = data.urlVisits || {};
    
    renderTabs();
  } catch (error) {
    console.error('Error loading data:', error);
    document.getElementById('tabsList').innerHTML = `
      <div class="loading">Error loading tabs: ${error.message}</div>
    `;
  }
}

// Find duplicate tabs
function findDuplicates() {
  const urlMap = new Map();
  const duplicates = [];
  
  // Group tabs by normalized URL
  allTabs.forEach(tab => {
    const normalizedUrl = getNormalizedUrl(tab.url);
    if (!urlMap.has(normalizedUrl)) {
      urlMap.set(normalizedUrl, []);
    }
    urlMap.get(normalizedUrl).push(tab);
  });
  
  // Find URLs with multiple tabs
  urlMap.forEach((tabs, url) => {
    if (tabs.length > 1) {
      const hostname = getDomain(url);
      const color = getColorForSite(hostname);
      const visitCount = urlVisits[url] || 0;
      
      duplicates.push({
        url,
        hostname,
        color,
        visitCount,
        tabs
      });
    }
  });
  
  // Sort by visit count (descending)
  return duplicates.sort((a, b) => b.visitCount - a.visitCount);
}

// Render tabs list
function renderTabs(searchTerm = '') {
  const tabsList = document.getElementById('tabsList');
  const noDuplicates = document.getElementById('noDuplicates');
  
  const duplicates = findDuplicates();
  
  // Filter by search term
  const filteredDuplicates = duplicates.filter(dup => {
    const searchLower = searchTerm.toLowerCase();
    return dup.hostname.toLowerCase().includes(searchLower) ||
           dup.url.toLowerCase().includes(searchLower) ||
           dup.tabs.some(tab => 
             tab.title && tab.title.toLowerCase().includes(searchLower)
           );
  });
  
  if (filteredDuplicates.length === 0) {
    tabsList.innerHTML = '';
    noDuplicates.style.display = 'block';
    if (searchTerm) {
      noDuplicates.innerHTML = `
        <div class="no-duplicates-icon">🔍</div>
        <p>No tabs found matching "${searchTerm}"</p>
      `;
    } else {
      noDuplicates.innerHTML = `
        <div class="no-duplicates-icon">✓</div>
        <p>No duplicate tabs found!</p>
        <p class="subtitle">All your tabs are unique</p>
      `;
    }
    return;
  }
  
  noDuplicates.style.display = 'none';
  
  let html = '';
  
  filteredDuplicates.forEach(dup => {
    const isDuplicate = dup.visitCount > 1;
    const badgeClass = isDuplicate ? 'visit-badge duplicate' : 'visit-badge';
    
    html += `
      <div class="url-group">
        <div class="url-group-header">
          <span>${dup.hostname}</span>
          <span class="${badgeClass}">${dup.visitCount} visits</span>
        </div>
        <div class="url-group-tabs">
    `;
    
    dup.tabs.forEach(tab => {
      const isActive = tab.id === activeTabId;
      const activeClass = isActive ? 'active' : '';
      
      html += `
        <div class="tab-item ${activeClass}" data-tab-id="${tab.id}">
          <div class="tab-header">
            <div class="tab-url">${tab.url}</div>
            <button class="close-btn" data-tab-id="${tab.id}" title="Close tab">×</button>
          </div>
          <div class="tab-title">${tab.title || 'Untitled'}</div>
          <div class="tab-meta">
            <span>Tab ID: ${tab.id}</span>
            <span class="tab-count">
              ${isActive ? '👁️ Active' : ''}
            </span>
          </div>
        </div>
      `;
    });
    
    html += `
        </div>
      </div>
    `;
  });
  
  tabsList.innerHTML = html;
  
  // Add event listeners
  document.querySelectorAll('.tab-item').forEach(item => {
    item.addEventListener('click', (e) => {
      if (!e.target.classList.contains('close-btn')) {
        const tabId = parseInt(item.dataset.tabId);
        activateTab(tabId);
      }
    });
  });
  
  document.querySelectorAll('.close-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const tabId = parseInt(btn.dataset.tabId);
      closeTab(tabId);
    });
  });
}

// Activate a tab
async function activateTab(tabId) {
  try {
    await chrome.tabs.update(tabId, { active: true });
    await chrome.windows.update((await chrome.tabs.get(tabId)).windowId, { focused: true });
    window.close();
  } catch (error) {
    console.error('Error activating tab:', error);
  }
}

// Close a tab
async function closeTab(tabId) {
  try {
    await chrome.tabs.remove(tabId);
    // Reload data after closing
    await loadData();
  } catch (error) {
    console.error('Error closing tab:', error);
  }
}

// Clear all data
async function clearAllData() {
  if (confirm('Are you sure you want to clear all tracking data? This will reset all visit counts.')) {
    try {
      await chrome.storage.local.clear();
      await loadData();
    } catch (error) {
      console.error('Error clearing data:', error);
      alert('Error clearing data: ' + error.message);
    }
  }
}

// Event listeners
document.getElementById('refreshBtn').addEventListener('click', loadData);

document.getElementById('searchInput').addEventListener('input', (e) => {
  renderTabs(e.target.value);
});

document.getElementById('clearDataBtn').addEventListener('click', clearAllData);

// Listen for tab changes
chrome.tabs.onActivated.addListener(loadData);
chrome.tabs.onUpdated.addListener(loadData);
chrome.tabs.onRemoved.addListener(loadData);

// Load data when popup opens
loadData();