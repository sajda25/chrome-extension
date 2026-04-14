// Notification Manager

const NOTIFICATION_TYPES = {
  BREAK_REMINDER: 'break_reminder',
  PRODUCTIVITY_LOW: 'productivity_low',
  DAILY_SUMMARY: 'daily_summary',
  GOAL_ACHIEVED: 'goal_achieved',
  TIMER_COMPLETE: 'timer_complete'
};

// Create notification
async function createNotification(type, data) {
  const notifications = {
    [NOTIFICATION_TYPES.BREAK_REMINDER]: {
      title: '⏰ Time for a Break',
      message: `You've been working for ${data.duration} minutes. Take a short break!`,
      iconUrl: 'icons/icon128.png'
    },
    [NOTIFICATION_TYPES.PRODUCTIVITY_LOW]: {
      title: '⚠️ Low Productivity Alert',
      message: `You've spent ${data.minutes} minutes on distracting sites. Stay focused!`,
      iconUrl: 'icons/icon128.png'
    },
    [NOTIFICATION_TYPES.DAILY_SUMMARY]: {
      title: '📊 Daily Summary',
      message: `Today: ${data.productive} productive, ${data.distracting} distracting. Score: ${data.score}%`,
      iconUrl: 'icons/icon128.png'
    },
    [NOTIFICATION_TYPES.GOAL_ACHIEVED]: {
      title: '🎉 Goal Achieved!',
      message: data.message,
      iconUrl: 'icons/icon128.png'
    },
    [NOTIFICATION_TYPES.TIMER_COMPLETE]: {
      title: '✅ Timer Complete',
      message: `Your ${data.mode} session is complete!`,
      iconUrl: 'icons/icon128.png'
    }
  };
  
  const notification = notifications[type];
  
  if (!notification) return;
  
  await chrome.notifications.create({
    type: 'basic',
    ...notification,
    priority: 2,
    requireInteraction: false
  });
}

// Check for break reminder
async function checkBreakReminder() {
  const data = await chrome.storage.local.get(['lastBreakCheck', 'settings']);
  const settings = data.settings || {};
  
  if (!settings.breakReminders) return;
  
  const now = Date.now();
  const lastCheck = data.lastBreakCheck || 0;
  const breakInterval = (settings.breakInterval || 60) * 60 * 1000; // Default 60 minutes
  
  if (now - lastCheck >= breakInterval) {
    createNotification(NOTIFICATION_TYPES.BREAK_REMINDER, {
      duration: Math.floor((now - lastCheck) / 60000)
    });
    
    await chrome.storage.local.set({ lastBreakCheck: now });
  }
}

// Check productivity
async function checkProductivity() {
  const data = await chrome.storage.local.get(['dailyStats', 'settings']);
  const settings = data.settings || {};
  
  if (!settings.productivityAlerts) return;
  
  const dailyStats = data.dailyStats || { productive: 0, distracting: 0 };
  const distractingMinutes = Math.floor(dailyStats.distracting / 60);
  
  // Alert if more than 30 minutes on distracting sites in a row
  if (distractingMinutes > 30) {
    createNotification(NOTIFICATION_TYPES.PRODUCTIVITY_LOW, {
      minutes: distractingMinutes
    });
  }
}

// Daily summary notification
async function sendDailySummary() {
  const data = await chrome.storage.local.get(['dailyStats', 'settings']);
  const settings = data.settings || {};
  
  if (!settings.dailySummary) return;
  
  const dailyStats = data.dailyStats || { productive: 0, distracting: 0 };
  const total = dailyStats.productive + dailyStats.distracting;
  const score = total > 0 ? Math.round((dailyStats.productive / total) * 100) : 0;
  
  createNotification(NOTIFICATION_TYPES.DAILY_SUMMARY, {
    productive: formatTime(dailyStats.productive),
    distracting: formatTime(dailyStats.distracting),
    score
  });
}

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createNotification,
    checkBreakReminder,
    checkProductivity,
    sendDailySummary,
    NOTIFICATION_TYPES
  };
}
