// Popup functionality for Productivity Tracker

const API_URL = 'http://localhost:5000/api';
let authToken = null;

// Initialize popup
document.addEventListener('DOMContentLoaded', async () => {
  // Get auth token from storage
  const result = await chrome.storage.local.get(['authToken']);
  authToken = result.authToken;

  loadStats();
  loadCurrentSite();
  loadTopSites();

  // Event listeners
  document.getElementById('settingsBtn').addEventListener('click', openSettings);
  document.getElementById('viewReportBtn').addEventListener('click', viewReport);
  document.getElementById('syncBtn').addEventListener('click', syncData);
  document.getElementById('quickBlockBtn').addEventListener('click', quickBlock);

  // Refresh every 5 seconds
  setInterval(() => {
    loadStats();
    loadCurrentSite();
  }, 5000);
});

// Load daily statistics
async function loadStats() {
  try {
    const data = await chrome.storage.local.get(['dailyStats', 'currentDate']);
    const today = new Date().toDateString();
    
    if (data.currentDate !== today) {
      // Reset daily stats for new day
      await chrome.storage.local.set({
        dailyStats: { productive: 0, distracting: 0 },
        currentDate: today
      });
      updateStatsDisplay(0, 0);
    } else if (data.dailyStats) {
      updateStatsDisplay(data.dailyStats.productive, data.dailyStats.distracting);
    }
  } catch (error) {
    console.error('Error loading stats:', error);
  }
}

// Update statistics display
function updateStatsDisplay(productive, distracting) {
  document.getElementById('productiveTime').textContent = formatTime(productive);
  document.getElementById('distractingTime').textContent = formatTime(distracting);
}

// Load current active site
async function loadCurrentSite() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.url) {
      const domain = new URL(tab.url).hostname;
      const data = await chrome.storage.local.get(['siteStats']);
      const siteStats = data.siteStats || {};
      const timeSpent = siteStats[domain]?.time || 0;
      
      document.getElementById('currentSite').innerHTML = `
        <span class="site-name">${domain}</span>
        <span class="site-time">${formatTime(timeSpent)}</span>
      `;
    }
  } catch (error) {
    console.error('Error loading current site:', error);
  }
}

// Load top sites
async function loadTopSites() {
  try {
    const data = await chrome.storage.local.get(['siteStats']);
    const siteStats = data.siteStats || {};
    
    // Convert to array and sort by time
    const sortedSites = Object.entries(siteStats)
      .sort((a, b) => b[1].time - a[1].time)
      .slice(0, 5);
    
    const listContainer = document.getElementById('topSitesList');
    
    if (sortedSites.length === 0) {
      listContainer.innerHTML = '<div class="empty-state">No activity yet</div>';
      return;
    }
    
    listContainer.innerHTML = sortedSites
      .map(([domain, data]) => `
        <div class="site-item">
          <span class="site-name">${domain}</span>
          <span class="site-time">${formatTime(data.time)}</span>
        </div>
      `)
      .join('');
  } catch (error) {
    console.error('Error loading top sites:', error);
  }
}

// Format time in seconds to readable format
function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

// Open settings page
function openSettings() {
  chrome.runtime.openOptionsPage();
}

// View full report
async function viewReport() {
  const data = await chrome.storage.local.get(['siteStats', 'dailyStats']);
  chrome.tabs.create({
    url: chrome.runtime.getURL('report.html')
  });
}

// Sync data with backend
async function syncData() {
  const syncBtn = document.getElementById('syncBtn');
  syncBtn.textContent = 'Syncing...';
  syncBtn.disabled = true;
  
  try {
    const data = await chrome.storage.local.get(['siteStats', 'dailyStats', 'authToken']);
    
    if (!data.authToken) {
      alert('Please login first in settings');
      syncBtn.textContent = 'Sync Data';
      syncBtn.disabled = false;
      return;
    }
    
    const response = await fetch(`${API_URL}/tracking/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${data.authToken}`
      },
      body: JSON.stringify({
        siteStats: data.siteStats || {},
        dailyStats: data.dailyStats || {},
        date: new Date().toISOString()
      })
    });
    
    if (response.ok) {
      syncBtn.textContent = '✓ Synced';
      setTimeout(() => {
        syncBtn.textContent = 'Sync Data';
        syncBtn.disabled = false;
      }, 2000);
    } else {
      throw new Error('Sync failed');
    }
  } catch (error) {
    console.error('Sync error:', error);
    syncBtn.textContent = '✗ Failed';
    setTimeout(() => {
      syncBtn.textContent = 'Sync Data';
      syncBtn.disabled = false;
    }, 2000);
  }
}

// Quick block site
async function quickBlock() {
  const input = document.getElementById('quickBlockInput');
  const site = input.value.trim();
  
  if (!site) {
    alert('Please enter a website');
    return;
  }
  
  try {
    const data = await chrome.storage.local.get(['blockedSites']);
    const blockedSites = data.blockedSites || [];
    
    if (!blockedSites.includes(site)) {
      blockedSites.push(site);
      await chrome.storage.local.set({ blockedSites });
      
      // Update blocking rules
      chrome.runtime.sendMessage({ 
        action: 'updateBlockedSites', 
        sites: blockedSites 
      });
      
      input.value = '';
      alert(`${site} has been blocked`);
    } else {
      alert('This site is already blocked');
    }
  } catch (error) {
    console.error('Error blocking site:', error);
    alert('Failed to block site');
  }
}
