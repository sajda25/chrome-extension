// Report page functionality

document.addEventListener('DOMContentLoaded', async () => {
  await loadReport();
});

async function loadReport() {
  const data = await chrome.storage.local.get(['siteStats', 'dailyStats', 'currentDate']);
  
  // Set date
  const date = new Date();
  document.getElementById('reportDate').textContent = 
    date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  
  const dailyStats = data.dailyStats || { productive: 0, distracting: 0 };
  const siteStats = data.siteStats || {};
  
  // Calculate totals
  const totalTime = dailyStats.productive + dailyStats.distracting;
  const sitesCount = Object.keys(siteStats).length;
  
  // Update summary cards
  document.getElementById('totalTime').textContent = formatTime(totalTime);
  document.getElementById('productiveTime').textContent = formatTime(dailyStats.productive);
  document.getElementById('distractingTime').textContent = formatTime(dailyStats.distracting);
  document.getElementById('sitesCount').textContent = sitesCount;
  
  if (totalTime > 0) {
    const productivePercent = Math.round((dailyStats.productive / totalTime) * 100);
    const distractingPercent = Math.round((dailyStats.distracting / totalTime) * 100);
    
    document.getElementById('productivePercent').textContent = `${productivePercent}% of total`;
    document.getElementById('distractingPercent').textContent = `${distractingPercent}% of total`;
  }
  
  // Display top sites
  displayTopSites(siteStats, totalTime);
}

function displayTopSites(siteStats, totalTime) {
  const sortedSites = Object.entries(siteStats)
    .sort((a, b) => b[1].time - a[1].time)
    .slice(0, 10);
  
  if (sortedSites.length === 0) {
    return;
  }
  
  const maxTime = sortedSites[0][1].time;
  
  const html = sortedSites
    .map(([domain, stats], index) => {
      const percentage = totalTime > 0 ? (stats.time / totalTime * 100).toFixed(1) : 0;
      const barWidth = maxTime > 0 ? (stats.time / maxTime * 100) : 0;
      
      return `
        <div class="site-item">
          <div class="site-info">
            <div class="site-rank">${index + 1}</div>
            <div class="site-name">${domain}</div>
          </div>
          <div class="site-stats">
            <div class="stat">
              <div class="stat-label">Time</div>
              <div class="stat-value">${formatTime(stats.time)}</div>
            </div>
            <div class="stat">
              <div class="stat-label">Visits</div>
              <div class="stat-value">${stats.visits}</div>
            </div>
            <div class="stat">
              <div class="stat-label">% of Total</div>
              <div class="stat-value">${percentage}%</div>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${barWidth}%"></div>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
  
  document.getElementById('topSitesList').innerHTML = html;
}

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

async function exportReport() {
  const data = await chrome.storage.local.get(['siteStats', 'dailyStats', 'currentDate']);
  
  const report = {
    date: new Date().toISOString(),
    dailyStats: data.dailyStats,
    siteStats: data.siteStats,
    generatedAt: new Date().toISOString()
  };
  
  const dataStr = JSON.stringify(report, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `productivity-report-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  
  URL.revokeObjectURL(url);
  
  alert('Report exported successfully!');
}

async function syncToBackend() {
  const API_URL = 'http://localhost:5000/api';
  const data = await chrome.storage.local.get(['siteStats', 'dailyStats', 'authToken']);
  
  if (!data.authToken) {
    alert('Please login first in the extension settings');
    return;
  }
  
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
      alert('Data synced to cloud successfully!');
    } else {
      throw new Error('Sync failed');
    }
  } catch (error) {
    console.error('Sync error:', error);
    alert('Failed to sync data. Make sure the backend server is running.');
  }
}
