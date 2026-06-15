// Content script - adds a visual banner on duplicate tabs
let bannerElement = null;
let isBannerVisible = false;

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'showDuplicateBanner') {
    showBanner(message.count, message.color);
  } else if (message.action === 'hideDuplicateBanner') {
    hideBanner();
  }
});

// Show the duplicate indicator banner
function showBanner(count, color) {
  // If banner already exists, just update it
  if (bannerElement) {
    const badgeText = bannerElement.querySelector('.duplicate-badge-text');
    if (badgeText) {
      badgeText.textContent = count > 1 ? `Duplicate Visit #${count}` : 'First Visit';
    }
    return;
  }

  // Create banner element
  bannerElement = document.createElement('div');
  bannerElement.id = 'url-tracker-duplicate-banner';
  bannerElement.innerHTML = `
    <div class="duplicate-badge-content">
      <div class="duplicate-badge-icon">🔄</div>
      <div class="duplicate-badge-text">${count > 1 ? `Duplicate Visit #${count}` : 'First Visit'}</div>
      <div class="duplicate-badge-close" onclick="this.parentElement.parentElement.style.display='none'">×</div>
    </div>
  `;

  // Add styles
  const styleElement = document.createElement('style');
  styleElement.textContent = `
    #url-tracker-duplicate-banner {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -10)} 100%);
      color: white;
      padding: 6px 16px;
      z-index: 999999;
      box-shadow: 0 2px 6px rgba(0,0,0,0.15);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      animation: slideDown 0.3s ease-out;
    }

    @keyframes slideDown {
      from {
        transform: translateY(-100%);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .duplicate-badge-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .duplicate-badge-icon {
      font-size: 16px;
      animation: spin 2s linear infinite;
    }

    .duplicate-badge-text {
      font-size: 13px;
      font-weight: 500;
      text-shadow: 0 1px 2px rgba(0,0,0,0.1);
    }

    .duplicate-badge-close {
      position: absolute;
      right: 16px;
      font-size: 20px;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 0.2s;
    }

    .duplicate-badge-close:hover {
      opacity: 1;
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    /* Adjust page content to avoid being covered */
    body {
      padding-top: ${count > 1 ? '35px' : '0'} !important;
    }
  `;

  // Append to page
  document.head.appendChild(styleElement);
  document.body.appendChild(bannerElement);
  isBannerVisible = true;

  // Add body padding adjustment for duplicate visits
  if (count > 1) {
    document.body.style.paddingTop = '35px';
  }
}

// Hide the banner
function hideBanner() {
  if (bannerElement) {
    bannerElement.remove();
    bannerElement = null;
    isBannerVisible = false;
    document.body.style.paddingTop = '0';
  }
}

// Helper function to darken/lighten color
function adjustColor(color, amount) {
  const clamp = (num) => Math.min(255, Math.max(0, num));
  
  if (color.startsWith('hsl')) {
    // Handle HSL colors
    const match = color.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
    if (match) {
      let h = parseInt(match[1]);
      let s = parseInt(match[2]);
      let l = clamp(parseInt(match[3]) + amount);
      return `hsl(${h}, ${s}%, ${l}%)`;
    }
  } else {
    // Handle hex colors
    const hex = color.replace('#', '');
    const num = parseInt(hex, 16);
    const r = clamp((num >> 16) + amount);
    const g = clamp(((num >> 8) & 0x00FF) + amount);
    const b = clamp((num & 0x0000FF) + amount);
    return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
  }
  
  return color;
}