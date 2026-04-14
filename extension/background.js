// Background service worker for Productivity Tracker

const API_URL = 'http://localhost:5000/api';

// Track active tab and time
let activeTabId = null;
let activeURL = null;
let startTime = Date.now();
let trackingInterval = null;

// Initialize on install
chrome.runtime.onInstalled.addListener(async () => {
  console.log('Productivity Tracker installed');
  
  // Initialize storage
  await chrome.storage.local.set({
    siteStats: {},
    dailyStats: { productive: 0, distracting: 0 },
    currentDate: new Date().toDateString(),
    blockedSites: [],
    productiveSites: [],
    distractingSites: ['facebook.com', 'twitter.com', 'instagram.com', 'reddit.com', 'youtube.com'],
    settings: {
      trackingEnabled: true,
      blockingEnabled: false,
      workHoursOnly: false,
      workHoursStart: '09:00',
      workHoursEnd: '17:00'
    }
  });
  
  // Create daily reset alarm
  chrome.alarms.create('dailyReset', {
    when: getNextMidnight(),
    periodInMinutes: 1440 // 24 hours
  });
  
  // Create auto-sync alarm (every 30 minutes)
  chrome.alarms.create('autoSync', {
    periodInMinutes: 30
  });
});

// Handle alarms
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'dailyReset') {
    await resetDailyStats();
  } else if (alarm.name === 'autoSync') {
    await autoSync();
  }
});

// Track active tab changes
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  await saveCurrentTracking();
  
  const tab = await chrome.tabs.get(activeInfo.tabId);
  activeTabId = activeInfo.tabId;
  activeURL = tab.url;
  startTime = Date.now();
  
  await checkAndBlockSite(tab.url);
});

// Track URL changes
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (tabId === activeTabId && changeInfo.url) {
    await saveCurrentTracking();
    
    activeURL = changeInfo.url;
    startTime = Date.now();
    
    await checkAndBlockSite(changeInfo.url);
  }
});

// Track window focus changes
chrome.windows.onFocusChanged.addListener(async (windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    // Browser lost focus
    await saveCurrentTracking();
    activeTabId = null;
    activeURL = null;
  } else {
    // Browser gained focus
    const tabs = await chrome.tabs.query({ active: true, windowId });
    if (tabs[0]) {
      activeTabId = tabs[0].id;
      activeURL = tabs[0].url;
      startTime = Date.now();
    }
  }
});

// Save current tracking data
async function saveCurrentTracking() {
  if (!activeURL || !activeURL.startsWith('http')) {
    return;
  }
  
  const timeSpent = Math.floor((Date.now() - startTime) / 1000);
  
  if (timeSpent < 1) {
    return; // Ignore very short visits
  }
  
  try {
    const domain = new URL(activeURL).hostname;
    const data = await chrome.storage.local.get([
      'siteStats', 
      'dailyStats', 
      'distractingSites',
      'settings'
    ]);
    
    // Check if tracking is enabled
    if (!data.settings?.trackingEnabled) {
      return;
    }
    
    // Check work hours
    if (data.settings?.workHoursOnly && !isWorkHours(data.settings)) {
      return;
    }
    
    // Update site stats
    const siteStats = data.siteStats || {};
    if (!siteStats[domain]) {
      siteStats[domain] = { time: 0, visits: 0, lastVisit: Date.now() };
    }
    siteStats[domain].time += timeSpent;
    siteStats[domain].visits += 1;
    siteStats[domain].lastVisit = Date.now();
    
    // Update daily stats
    const dailyStats = data.dailyStats || { productive: 0, distracting: 0 };
    const distractingSites = data.distractingSites || [];
    
    if (distractingSites.some(site => domain.includes(site))) {
      dailyStats.distracting += timeSpent;
    } else {
      dailyStats.productive += timeSpent;
    }
    
    await chrome.storage.local.set({ siteStats, dailyStats });
    
    // Update badge
    updateBadge(dailyStats);
    
  } catch (error) {
    console.error('Error saving tracking data:', error);
  }
}

// Check if current time is within work hours
function isWorkHours(settings) {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const [startHour, startMin] = settings.workHoursStart.split(':').map(Number);
  const [endHour, endMin] = settings.workHoursEnd.split(':').map(Number);
  
  const startTime = startHour * 60 + startMin;
  const endTime = endHour * 60 + endMin;
  
  return currentTime >= startTime && currentTime <= endTime;
}

// Check and block sites
async function checkAndBlockSite(url) {
  if (!url || !url.startsWith('http')) {
    return;
  }
  
  try {
    const domain = new URL(url).hostname;
    const data = await chrome.storage.local.get(['blockedSites', 'settings']);
    
    if (!data.settings?.blockingEnabled) {
      return;
    }
    
    const blockedSites = data.blockedSites || [];
    const isBlocked = blockedSites.some(site => domain.includes(site));
    
    if (isBlocked) {
      chrome.tabs.update(activeTabId, {
        url: chrome.runtime.getURL('blocked.html')
      });
    }
  } catch (error) {
    console.error('Error checking blocked site:', error);
  }
}

// Update extension badge
function updateBadge(dailyStats) {
  const totalHours = Math.floor((dailyStats.productive + dailyStats.distracting) / 3600);
  chrome.action.setBadgeText({ text: totalHours > 0 ? `${totalHours}h` : '' });
  chrome.action.setBadgeBackgroundColor({ color: '#667eea' });
}

// Reset daily stats at midnight
async function resetDailyStats() {
  const data = await chrome.storage.local.get(['siteStats', 'dailyStats', 'authToken']);
  
  // Save to backend before resetting
  if (data.authToken) {
    await syncToBackend(data);
  }
  
  // Reset stats
  await chrome.storage.local.set({
    dailyStats: { productive: 0, distracting: 0 },
    currentDate: new Date().toDateString()
  });
  
  chrome.action.setBadgeText({ text: '' });
}

// Auto-sync to backend
async function autoSync() {
  const data = await chrome.storage.local.get(['siteStats', 'dailyStats', 'authToken', 'settings']);
  
  if (data.authToken && data.settings?.autoSync !== false) {
    await syncToBackend(data);
  }
}

// Sync data to backend
async function syncToBackend(data) {
  try {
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
      console.log('Data synced successfully');
    }
  } catch (error) {
    console.error('Sync error:', error);
  }
}

// Get next midnight timestamp
function getNextMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return midnight.getTime();
}

// Handle messages from popup/options
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'updateBlockedSites') {
    updateBlockingRules(request.sites);
  } else if (request.action === 'getStats') {
    chrome.storage.local.get(['siteStats', 'dailyStats'], sendResponse);
    return true;
  } else if (request.action === 'saveTracking') {
    saveCurrentTracking().then(() => sendResponse({ success: true }));
    return true;
  }
});

// Update declarative net request rules for blocking
async function updateBlockingRules(blockedSites) {
  const rules = blockedSites.map((site, index) => ({
    id: index + 1,
    priority: 1,
    action: { type: 'redirect', redirect: { url: chrome.runtime.getURL('blocked.html') } },
    condition: {
      urlFilter: `*://*.${site}/*`,
      resourceTypes: ['main_frame']
    }
  }));
  
  try {
    // Remove old rules
    const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
    const ruleIds = existingRules.map(rule => rule.id);
    
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: ruleIds,
      addRules: rules
    });
  } catch (error) {
    console.error('Error updating blocking rules:', error);
  }
}

// Keep service worker alive
chrome.runtime.onStartup.addListener(() => {
  console.log('Extension started');
});
