// Options page functionality

const API_URL = 'http://localhost:5000/api';

// Initialize options page
document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  await loadAuthState();
  await loadSiteLists();
  
  // Event listeners
  document.getElementById('loginBtn').addEventListener('click', login);
  document.getElementById('registerBtn').addEventListener('click', register);
  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('saveBtn').addEventListener('click', saveSettings);
  
  document.getElementById('addBlockedBtn').addEventListener('click', () => addSite('blocked'));
  document.getElementById('addDistractingBtn').addEventListener('click', () => addSite('distracting'));
  document.getElementById('addProductiveBtn').addEventListener('click', () => addSite('productive'));
  
  document.getElementById('exportBtn').addEventListener('click', exportData);
  document.getElementById('clearBtn').addEventListener('click', clearData);
  document.getElementById('syncNowBtn').addEventListener('click', syncNow);
});

// Load settings from storage
async function loadSettings() {
  const data = await chrome.storage.local.get(['settings']);
  const settings = data.settings || {};
  
  document.getElementById('trackingEnabled').checked = settings.trackingEnabled !== false;
  document.getElementById('workHoursOnly').checked = settings.workHoursOnly || false;
  document.getElementById('workHoursStart').value = settings.workHoursStart || '09:00';
  document.getElementById('workHoursEnd').value = settings.workHoursEnd || '17:00';
  document.getElementById('blockingEnabled').checked = settings.blockingEnabled || false;
  document.getElementById('autoSync').checked = settings.autoSync !== false;
}

// Load authentication state
async function loadAuthState() {
  const data = await chrome.storage.local.get(['authToken', 'userEmail']);
  
  if (data.authToken && data.userEmail) {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('userInfo').style.display = 'block';
    document.getElementById('userEmail').textContent = data.userEmail;
  } else {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('userInfo').style.display = 'none';
  }
}

// Load site lists
async function loadSiteLists() {
  const data = await chrome.storage.local.get(['blockedSites', 'distractingSites', 'productiveSites']);
  
  displaySites('blockedSitesList', data.blockedSites || [], 'blocked');
  displaySites('distractingSitesList', data.distractingSites || [], 'distracting');
  displaySites('productiveSitesList', data.productiveSites || [], 'productive');
}

// Display sites in list
function displaySites(containerId, sites, type) {
  const container = document.getElementById(containerId);
  
  if (sites.length === 0) {
    container.innerHTML = '<div class="empty-state">No sites added</div>';
    return;
  }
  
  container.innerHTML = sites
    .map(site => `
      <div class="site-tag">
        <span>${site}</span>
        <button class="remove-btn" onclick="removeSite('${type}', '${site}')">×</button>
      </div>
    `)
    .join('');
}

// Add site to list
async function addSite(type) {
  let input, storageKey, listId;
  
  if (type === 'blocked') {
    input = document.getElementById('newBlockedSite');
    storageKey = 'blockedSites';
    listId = 'blockedSitesList';
  } else if (type === 'distracting') {
    input = document.getElementById('newDistractingSite');
    storageKey = 'distractingSites';
    listId = 'distractingSitesList';
  } else {
    input = document.getElementById('newProductiveSite');
    storageKey = 'productiveSites';
    listId = 'productiveSitesList';
  }
  
  const site = input.value.trim();
  
  if (!site) {
    alert('Please enter a website');
    return;
  }
  
  const data = await chrome.storage.local.get([storageKey]);
  const sites = data[storageKey] || [];
  
  if (!sites.includes(site)) {
    sites.push(site);
    await chrome.storage.local.set({ [storageKey]: sites });
    displaySites(listId, sites, type);
    input.value = '';
    
    // Update blocking rules if it's a blocked site
    if (type === 'blocked') {
      chrome.runtime.sendMessage({ action: 'updateBlockedSites', sites });
    }
  } else {
    alert('Site already exists in the list');
  }
}

// Remove site from list
window.removeSite = async function(type, site) {
  let storageKey, listId;
  
  if (type === 'blocked') {
    storageKey = 'blockedSites';
    listId = 'blockedSitesList';
  } else if (type === 'distracting') {
    storageKey = 'distractingSites';
    listId = 'distractingSitesList';
  } else {
    storageKey = 'productiveSites';
    listId = 'productiveSitesList';
  }
  
  const data = await chrome.storage.local.get([storageKey]);
  const sites = (data[storageKey] || []).filter(s => s !== site);
  
  await chrome.storage.local.set({ [storageKey]: sites });
  displaySites(listId, sites, type);
  
  // Update blocking rules if it's a blocked site
  if (type === 'blocked') {
    chrome.runtime.sendMessage({ action: 'updateBlockedSites', sites });
  }
};

// Save settings
async function saveSettings() {
  const settings = {
    trackingEnabled: document.getElementById('trackingEnabled').checked,
    workHoursOnly: document.getElementById('workHoursOnly').checked,
    workHoursStart: document.getElementById('workHoursStart').value,
    workHoursEnd: document.getElementById('workHoursEnd').value,
    blockingEnabled: document.getElementById('blockingEnabled').checked,
    autoSync: document.getElementById('autoSync').checked
  };
  
  await chrome.storage.local.set({ settings });
  
  const btn = document.getElementById('saveBtn');
  btn.textContent = '✓ Settings Saved!';
  btn.style.background = '#10b981';
  
  setTimeout(() => {
    btn.textContent = 'Save Settings';
    btn.style.background = '';
  }, 2000);
}

// Login
async function login() {
  const email = document.getElementById('emailInput').value;
  const password = document.getElementById('passwordInput').value;
  
  if (!email || !password) {
    alert('Please enter email and password');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      await chrome.storage.local.set({
        authToken: data.token,
        userEmail: email
      });
      
      await loadAuthState();
      alert('Login successful!');
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (error) {
    console.error('Login error:', error);
    alert('Login failed. Make sure the backend server is running.');
  }
}

// Register
async function register() {
  const email = document.getElementById('emailInput').value;
  const password = document.getElementById('passwordInput').value;
  
  if (!email || !password) {
    alert('Please enter email and password');
    return;
  }
  
  if (password.length < 6) {
    alert('Password must be at least 6 characters');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      await chrome.storage.local.set({
        authToken: data.token,
        userEmail: email
      });
      
      await loadAuthState();
      alert('Registration successful!');
    } else {
      alert(data.message || 'Registration failed');
    }
  } catch (error) {
    console.error('Registration error:', error);
    alert('Registration failed. Make sure the backend server is running.');
  }
}

// Logout
async function logout() {
  await chrome.storage.local.remove(['authToken', 'userEmail']);
  await loadAuthState();
  document.getElementById('emailInput').value = '';
  document.getElementById('passwordInput').value = '';
}

// Export data
async function exportData() {
  const data = await chrome.storage.local.get(null);
  const dataStr = JSON.stringify(data, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `productivity-tracker-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  
  URL.revokeObjectURL(url);
}

// Clear data
async function clearData() {
  if (!confirm('Are you sure you want to clear all tracking data? This cannot be undone.')) {
    return;
  }
  
  const authData = await chrome.storage.local.get(['authToken', 'userEmail']);
  
  await chrome.storage.local.clear();
  
  // Restore auth data and default settings
  await chrome.storage.local.set({
    authToken: authData.authToken,
    userEmail: authData.userEmail,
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
      workHoursEnd: '17:00',
      autoSync: true
    }
  });
  
  alert('All data cleared!');
  location.reload();
}

// Sync now
async function syncNow() {
  const btn = document.getElementById('syncNowBtn');
  btn.textContent = 'Syncing...';
  btn.disabled = true;
  
  try {
    const data = await chrome.storage.local.get(['siteStats', 'dailyStats', 'authToken']);
    
    if (!data.authToken) {
      alert('Please login first');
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
      btn.textContent = '✓ Synced!';
      btn.style.background = '#10b981';
    } else {
      throw new Error('Sync failed');
    }
  } catch (error) {
    console.error('Sync error:', error);
    btn.textContent = '✗ Failed';
    btn.style.background = '#ef4444';
  } finally {
    setTimeout(() => {
      btn.textContent = 'Sync Now';
      btn.style.background = '';
      btn.disabled = false;
    }, 2000);
  }
}
