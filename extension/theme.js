// Dark mode toggle functionality

const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto'
};

// Initialize theme
async function initTheme() {
  const data = await chrome.storage.local.get(['theme']);
  const theme = data.theme || THEMES.AUTO;
  applyTheme(theme);
}

// Apply theme to document
function applyTheme(theme) {
  let effectiveTheme = theme;
  
  if (theme === THEMES.AUTO) {
    // Detect system preference
    effectiveTheme = window.matchMedia('(prefers-color-scheme: dark)').matches 
      ? THEMES.DARK 
      : THEMES.LIGHT;
  }
  
  document.documentElement.setAttribute('data-theme', effectiveTheme);
  localStorage.setItem('theme', effectiveTheme);
}

// Toggle theme
async function toggleTheme() {
  const data = await chrome.storage.local.get(['theme']);
  const currentTheme = data.theme || THEMES.LIGHT;
  
  const newTheme = currentTheme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
  
  await chrome.storage.local.set({ theme: newTheme });
  applyTheme(newTheme);
  
  return newTheme;
}

// Get current theme
async function getCurrentTheme() {
  const data = await chrome.storage.local.get(['theme']);
  return data.theme || THEMES.AUTO;
}

// Save theme preference
async function saveTheme(theme) {
  await chrome.storage.local.set({ theme });
  applyTheme(theme);
}

// Listen for system theme changes
if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', async (e) => {
    const data = await chrome.storage.local.get(['theme']);
    if (data.theme === THEMES.AUTO) {
      applyTheme(THEMES.AUTO);
    }
  });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initTheme,
    applyTheme,
    toggleTheme,
    getCurrentTheme,
    saveTheme,
    THEMES
  };
}
