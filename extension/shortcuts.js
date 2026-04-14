// Keyboard Shortcuts Handler

// Listen for keyboard commands
chrome.commands.onCommand.addListener((command) => {
  switch (command) {
    case 'open-popup':
      chrome.action.openPopup();
      break;
      
    case 'quick-block':
      handleQuickBlock();
      break;
      
    case 'view-stats':
      chrome.tabs.create({ url: chrome.runtime.getURL('report.html') });
      break;
      
    case 'toggle-tracking':
      toggleTracking();
      break;
      
    case 'open-timer':
      chrome.windows.create({
        url: chrome.runtime.getURL('timer.html'),
        type: 'popup',
        width: 340,
        height: 440
      });
      break;
  }
});

// Quick block current site
async function handleQuickBlock() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (tab && tab.url && tab.url.startsWith('http')) {
    const domain = new URL(tab.url).hostname;
    const data = await chrome.storage.local.get(['blockedSites']);
    const blockedSites = data.blockedSites || [];
    
    if (!blockedSites.includes(domain)) {
      blockedSites.push(domain);
      await chrome.storage.local.set({ blockedSites });
      
      // Update blocking rules
      chrome.runtime.sendMessage({ 
        action: 'updateBlockedSites', 
        sites: blockedSites 
      });
      
      // Show notification
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.png',
        title: 'Site Blocked',
        message: `${domain} has been added to blocked sites`
      });
      
      // Close the tab
      chrome.tabs.remove(tab.id);
    }
  }
}

// Toggle tracking on/off
async function toggleTracking() {
  const data = await chrome.storage.local.get(['settings']);
  const settings = data.settings || {};
  
  settings.trackingEnabled = !settings.trackingEnabled;
  await chrome.storage.local.set({ settings });
  
  const status = settings.trackingEnabled ? 'enabled' : 'disabled';
  
  chrome.notifications.create({
    type: 'basic',
    iconUrl: 'icons/icon128.png',
    title: 'Tracking ' + (settings.trackingEnabled ? 'Enabled' : 'Disabled'),
    message: `Time tracking has been ${status}`
  });
}
