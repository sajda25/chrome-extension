// Content script for Productivity Tracker
// Tracks user activity on web pages

let isActive = true;
let idleTimer = null;
const IDLE_TIMEOUT = 60000; // 1 minute

// Track user activity
function trackActivity() {
  isActive = true;
  resetIdleTimer();
}

// Reset idle timer
function resetIdleTimer() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    isActive = false;
  }, IDLE_TIMEOUT);
}

// Monitor user interactions
document.addEventListener('mousemove', trackActivity);
document.addEventListener('keypress', trackActivity);
document.addEventListener('click', trackActivity);
document.addEventListener('scroll', trackActivity);

// Listen for visibility changes
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Page is hidden, save tracking data
    chrome.runtime.sendMessage({ action: 'saveTracking' });
  } else {
    // Page is visible again
    trackActivity();
  }
});

// Notify background script when page loads
window.addEventListener('load', () => {
  trackActivity();
});

// Initialize idle timer
resetIdleTimer();
