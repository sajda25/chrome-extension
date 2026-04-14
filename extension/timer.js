// Pomodoro Timer Functionality

let timerInterval = null;
let timeRemaining = 25 * 60; // 25 minutes in seconds
let isRunning = false;
let currentMode = 'focus';
let sessionsToday = 0;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  loadSessionCount();
  setupEventListeners();
  updateDisplay();
});

function setupEventListeners() {
  // Mode buttons
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (isRunning) return; // Don't allow mode change while running
      
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      currentMode = btn.dataset.mode;
      timeRemaining = parseInt(btn.dataset.duration) * 60;
      updateDisplay();
    });
  });
  
  // Control buttons
  document.getElementById('startBtn').addEventListener('click', toggleTimer);
  document.getElementById('resetBtn').addEventListener('click', resetTimer);
}

function toggleTimer() {
  const startBtn = document.getElementById('startBtn');
  
  if (isRunning) {
    // Pause
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.textContent = 'Resume';
  } else {
    // Start/Resume
    isRunning = true;
    startBtn.textContent = 'Pause';
    
    timerInterval = setInterval(() => {
      timeRemaining--;
      
      if (timeRemaining <= 0) {
        timerComplete();
      }
      
      updateDisplay();
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  
  const activeBtn = document.querySelector('.mode-btn.active');
  timeRemaining = parseInt(activeBtn.dataset.duration) * 60;
  
  document.getElementById('startBtn').textContent = 'Start';
  updateDisplay();
}

function timerComplete() {
  clearInterval(timerInterval);
  isRunning = false;
  
  // Play notification sound (browser will handle this)
  chrome.runtime.sendMessage({ 
    action: 'timerComplete', 
    mode: currentMode 
  });
  
  // Increment session count if it was a focus session
  if (currentMode === 'focus') {
    sessionsToday++;
    saveSessionCount();
    updateSessionCount();
  }
  
  // Auto-switch to break mode
  if (currentMode === 'focus') {
    const breakBtn = document.querySelector('[data-mode="short"]');
    breakBtn.click();
  } else {
    const focusBtn = document.querySelector('[data-mode="focus"]');
    focusBtn.click();
  }
  
  document.getElementById('startBtn').textContent = 'Start';
  
  // Show notification
  alert(`${currentMode === 'focus' ? 'Focus' : 'Break'} session complete! Time for ${currentMode === 'focus' ? 'a break' : 'focus'}.`);
}

function updateDisplay() {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  
  const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  document.getElementById('timerDisplay').textContent = display;
  
  // Update title
  document.title = `${display} - Focus Timer`;
}

async function loadSessionCount() {
  const data = await chrome.storage.local.get(['focusSessions', 'focusDate']);
  const today = new Date().toDateString();
  
  if (data.focusDate === today) {
    sessionsToday = data.focusSessions || 0;
  } else {
    sessionsToday = 0;
    await chrome.storage.local.set({ 
      focusSessions: 0, 
      focusDate: today 
    });
  }
  
  updateSessionCount();
}

function updateSessionCount() {
  document.getElementById('sessionCount').textContent = `Sessions today: ${sessionsToday}`;
}

async function saveSessionCount() {
  await chrome.storage.local.set({ 
    focusSessions: sessionsToday,
    focusDate: new Date().toDateString()
  });
}
