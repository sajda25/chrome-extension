// Utility functions for the extension// Utility functions for common operations
















































































































































































































































}  };    storage    isValidEmail,    generateColor,    calculateStreak,    getTimeGreeting,    matchesSitePattern,    mergeObjects,    deepClone,    throttle,    debounce,    getProductivityLevel,    calculateProductivityScore,    formatDateISO,    formatDate,    getDateAtMidnight,    isValidWebUrl,    extractDomain,    formatTimeDetailed,    formatTime,  module.exports = {if (typeof module !== 'undefined' && module.exports) {// Export utilities};  }    return await chrome.storage.local.clear();  async clear() {    },    return await chrome.storage.local.remove(keys);  async remove(keys) {    },    return await chrome.storage.local.set(items);  async set(items) {    },    return await chrome.storage.local.get(keys);  async get(keys) {const storage = {// Storage helpers}  return re.test(email);  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;function isValidEmail(email) {// Validate email}  return colors[Math.floor(Math.random() * colors.length)];    }    return colors[Math.abs(hash) % colors.length];    }, 0);      return char.charCodeAt(0) + ((acc << 5) - acc);    const hash = seed.split('').reduce((acc, char) => {    // Deterministic color based on seed  if (seed) {    ];    '#43e97b', '#fa709a', '#fee140', '#30cfd0'    '#667eea', '#764ba2', '#f093fb', '#4facfe',  const colors = [function generateColor(seed) {// Generate random color}  return streak;    }    }      break;    } else {      streak++;    if (recordDate.getTime() === expectedDate.getTime()) {        expectedDate.setDate(expectedDate.getDate() - i);    const expectedDate = new Date(today);    const recordDate = getDateAtMidnight(sorted[i].date);  for (let i = 0; i < sorted.length; i++) {  // Check consecutive days    );    new Date(b.date) - new Date(a.date)  const sorted = dailyRecords.sort((a, b) =>   // Sort by date descending    const today = getDateAtMidnight();  let streak = 0;    if (!dailyRecords || dailyRecords.length === 0) return 0;function calculateStreak(dailyRecords) {// Calculate streak days}  return 'Good evening';  if (hour < 18) return 'Good afternoon';  if (hour < 12) return 'Good morning';    const hour = new Date().getHours();function getTimeGreeting() {// Get time of day greeting}  return false;    }    return regex.test(domain);    const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');  if (pattern.includes('*')) {  // Pattern with wildcard    if (domain.endsWith('.' + pattern)) return true;  // Subdomain match    if (domain === pattern) return true;  // Exact match    if (!domain) return false;  const domain = extractDomain(url);function matchesSitePattern(url, pattern) {// Check if site matches pattern}  return Object.assign({}, target, ...sources);function mergeObjects(target, ...sources) {// Merge objects}  return JSON.parse(JSON.stringify(obj));function deepClone(obj) {// Deep clone object}  };    }      setTimeout(() => inThrottle = false, limit);      inThrottle = true;      func.apply(this, args);    if (!inThrottle) {  return function(...args) {  let inThrottle;function throttle(func, limit) {// Throttle function for performance}  };    timeout = setTimeout(later, wait);    clearTimeout(timeout);    };      func(...args);      clearTimeout(timeout);    const later = () => {  return function executedFunction(...args) {  let timeout;function debounce(func, wait) {// Debounce function for performance}  return { level: 'Needs Improvement', emoji: '⚠️', color: '#ef4444' };  if (score >= 40) return { level: 'Fair', emoji: '😐', color: '#f59e0b' };  if (score >= 60) return { level: 'Good', emoji: '👍', color: '#3b82f6' };  if (score >= 80) return { level: 'Excellent', emoji: '🌟', color: '#10b981' };function getProductivityLevel(score) {// Get productivity level based on score}  return total > 0 ? Math.round((productive / total) * 100) : 0;  const total = productive + distracting;function calculateProductivityScore(productive, distracting) {// Calculate productivity score}  return new Date(date).toISOString();function formatDateISO(date) {// Format date for API}  });    day: 'numeric'    month: 'short',    year: 'numeric',    weekday: 'short',  return new Date(date).toLocaleDateString('en-US', {function formatDate(date) {// Format date for display}  return d;  d.setHours(0, 0, 0, 0);  const d = new Date(date);function getDateAtMidnight(date = new Date()) {// Get date at midnight (for daily grouping)}  return url && (url.startsWith('http://') || url.startsWith('https://'));function isValidWebUrl(url) {// Check if URL is valid web page}  }    return null;  } catch (e) {    return urlObj.hostname.replace(/^www\./, '');    const urlObj = new URL(url);  try {function extractDomain(url) {// Extract domain from URL}  return parts.join(' ');    if (secs > 0 || parts.length === 0) parts.push(`${secs}s`);  if (minutes > 0) parts.push(`${minutes}m`);  if (hours > 0) parts.push(`${hours}h`);  const parts = [];    const secs = seconds % 60;  const minutes = Math.floor((seconds % 3600) / 60);  const hours = Math.floor(seconds / 3600);function formatTimeDetailed(seconds) {// Format time with seconds}  return `${secs}s`;  }    return `${minutes}m`;  } else if (minutes > 0) {    return `${hours}h ${minutes}m`;  if (hours > 0) {    const secs = seconds % 60;  const minutes = Math.floor((seconds % 3600) / 60);  const hours = Math.floor(seconds / 3600);function formatTime(seconds) {// Format time from seconds to readable string
// Format seconds to readable time string
function formatTime(seconds) {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  
  return `${minutes}m ${remainingSeconds}s`;
}

// Format time for display (no seconds)
function formatTimeShort(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  
  return `${minutes}m`;
}

// Get domain from URL
function getDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch (error) {
    return null;
  }
}

// Check if URL is trackable
function isTrackableURL(url) {
  if (!url) return false;
  return url.startsWith('http://') || url.startsWith('https://');
}

// Calculate productivity score
function calculateProductivityScore(productive, distracting) {
  const total = productive + distracting;
  if (total === 0) return 0;
  return Math.round((productive / total) * 100);
}

// Get productivity rating
function getProductivityRating(score) {
  if (score >= 80) return { text: 'Excellent', emoji: '🌟', color: '#10b981' };
  if (score >= 60) return { text: 'Good', emoji: '✅', color: '#059669' };
  if (score >= 40) return { text: 'Fair', emoji: '⚠️', color: '#f59e0b' };
  if (score >= 20) return { text: 'Poor', emoji: '📉', color: '#ef4444' };
  return { text: 'Very Low', emoji: '❌', color: '#dc2626' };
}

// Sort sites by time
function sortSitesByTime(siteStats, limit = 10) {
  return Object.entries(siteStats)
    .sort((a, b) => b[1].time - a[1].time)
    .slice(0, limit)
    .map(([domain, stats]) => ({
      domain,
      ...stats
    }));
}

// Group tracking data by date
function groupByDate(trackingDataArray) {
  const grouped = {};
  
  trackingDataArray.forEach(data => {
    const dateKey = new Date(data.date).toDateString();
    if (!grouped[dateKey]) {
      grouped[dateKey] = {
        date: data.date,
        productive: 0,
        distracting: 0,
        sites: new Map()
      };
    }
    
    grouped[dateKey].productive += data.dailyStats.productive;
    grouped[dateKey].distracting += data.dailyStats.distracting;
    
    // Merge site stats
    for (const [domain, stats] of data.siteStats.entries()) {
      if (grouped[dateKey].sites.has(domain)) {
        const existing = grouped[dateKey].sites.get(domain);
        existing.time += stats.time;
        existing.visits += stats.visits;
      } else {
        grouped[dateKey].sites.set(domain, { ...stats });
      }
    }
  });
  
  return Object.values(grouped);
}

// Calculate date range
function getDateRange(days) {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);
  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);
  
  return { start, end };
}

// Check if date is today
function isToday(date) {
  const today = new Date();
  const checkDate = new Date(date);
  
  return checkDate.toDateString() === today.toDateString();
}

// Get week number
function getWeekNumber(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 4 - (d.getDay() || 7));
  const yearStart = new Date(d.getFullYear(), 0, 1);
  const weekNumber = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return weekNumber;
}

// Format date for display
function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

// Format time of day
function formatTimeOfDay(date) {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Deep clone object
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// Check if object is empty
function isEmpty(obj) {
  return Object.keys(obj).length === 0;
}

// Generate random color
function randomColor() {
  const colors = [
    '#667eea', '#764ba2', '#f093fb', '#4facfe',
    '#43e97b', '#fa709a', '#fee140', '#30cfd0'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Validate email
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Sanitize input
function sanitizeInput(str) {
  return str.trim().toLowerCase();
}

// Export for use in different environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    formatTime,
    formatTimeShort,
    getDomain,
    isTrackableURL,
    calculateProductivityScore,
    getProductivityRating,
    sortSitesByTime,
    groupByDate,
    getDateRange,
    isToday,
    getWeekNumber,
    formatDate,
    formatTimeOfDay,
    debounce,
    throttle,
    deepClone,
    isEmpty,
    randomColor,
    isValidEmail,
    sanitizeInput
  };
}
