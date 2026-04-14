const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const TrackingData = require('../models/TrackingData');
const Report = require('../models/Report');

// @route   GET /api/reports/daily
// @desc    Get daily report
// @access  Private
router.get('/daily', protect, async (req, res) => {
  try {
    const { date } = req.query;
    const reportDate = date ? new Date(date) : new Date();
    reportDate.setHours(0, 0, 0, 0);
    
    const trackingData = await TrackingData.findOne({
      user: req.user._id,
      date: reportDate
    });
    
    if (!trackingData) {
      return res.json({
        success: true,
        data: {
          summary: {
            totalTime: 0,
            productiveTime: 0,
            distractingTime: 0,
            sitesVisited: 0,
            productivityScore: 0
          },
          topSites: [],
          insights: []
        }
      });
    }
    
    // Calculate summary
    const totalTime = trackingData.dailyStats.productive + trackingData.dailyStats.distracting;
    const productivityScore = totalTime > 0 
      ? Math.round((trackingData.dailyStats.productive / totalTime) * 100) 
      : 0;
    
    // Get top sites
    const siteStatsArray = Array.from(trackingData.siteStats.entries())
      .map(([domain, stats]) => ({
        domain,
        time: stats.time,
        visits: stats.visits
      }))
      .sort((a, b) => b.time - a.time)
      .slice(0, 10);
    
    // Generate insights
    const insights = generateInsights(trackingData, productivityScore);
    
    const report = {
      summary: {
        totalTime,
        productiveTime: trackingData.dailyStats.productive,
        distractingTime: trackingData.dailyStats.distracting,
        sitesVisited: trackingData.siteStats.size,
        productivityScore
      },
      topSites: siteStatsArray,
      insights,
      date: reportDate
    };
    
    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Daily report error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating daily report',
      error: error.message
    });
  }
});

// @route   GET /api/reports/weekly
// @desc    Get weekly report
// @access  Private
router.get('/weekly', protect, async (req, res) => {
  try {
    const endDate = new Date();
    endDate.setHours(23, 59, 59, 999);
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7);
    startDate.setHours(0, 0, 0, 0);
    
    const trackingData = await TrackingData.find({
      user: req.user._id,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: 1 });
    
    // Aggregate data
    const aggregated = aggregateData(trackingData);
    
    res.json({
      success: true,
      data: {
        reportType: 'weekly',
        startDate,
        endDate,
        ...aggregated
      }
    });
  } catch (error) {
    console.error('Weekly report error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating weekly report',
      error: error.message
    });
  }
});

// @route   GET /api/reports/monthly
// @desc    Get monthly report
// @access  Private
router.get('/monthly', protect, async (req, res) => {
  try {
    const endDate = new Date();
    endDate.setHours(23, 59, 59, 999);
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    startDate.setHours(0, 0, 0, 0);
    
    const trackingData = await TrackingData.find({
      user: req.user._id,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: 1 });
    
    // Aggregate data
    const aggregated = aggregateData(trackingData);
    
    res.json({
      success: true,
      data: {
        reportType: 'monthly',
        startDate,
        endDate,
        ...aggregated
      }
    });
  } catch (error) {
    console.error('Monthly report error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating monthly report',
      error: error.message
    });
  }
});

// Helper function to aggregate data
function aggregateData(trackingDataArray) {
  let totalProductive = 0;
  let totalDistracting = 0;
  const allSites = new Map();
  
  trackingDataArray.forEach(data => {
    totalProductive += data.dailyStats.productive;
    totalDistracting += data.dailyStats.distracting;
    
    // Aggregate site stats
    for (const [domain, stats] of data.siteStats.entries()) {
      if (allSites.has(domain)) {
        const existing = allSites.get(domain);
        existing.time += stats.time;
        existing.visits += stats.visits;
      } else {
        allSites.set(domain, {
          time: stats.time,
          visits: stats.visits
        });
      }
    }
  });
  
  const totalTime = totalProductive + totalDistracting;
  const productivityScore = totalTime > 0 
    ? Math.round((totalProductive / totalTime) * 100) 
    : 0;
  
  // Get top sites
  const topSites = Array.from(allSites.entries())
    .map(([domain, stats]) => ({
      domain,
      time: stats.time,
      visits: stats.visits
    }))
    .sort((a, b) => b.time - a.time)
    .slice(0, 15);
  
  return {
    summary: {
      totalTime,
      productiveTime: totalProductive,
      distractingTime: totalDistracting,
      sitesVisited: allSites.size,
      productivityScore,
      daysTracked: trackingDataArray.length
    },
    topSites,
    dailyBreakdown: trackingDataArray.map(data => ({
      date: data.date,
      productive: data.dailyStats.productive,
      distracting: data.dailyStats.distracting
    }))
  };
}

// Helper function to generate insights
function generateInsights(trackingData, productivityScore) {
  const insights = [];
  
  if (productivityScore >= 80) {
    insights.push('Excellent productivity today! Keep up the great work!');
  } else if (productivityScore >= 60) {
    insights.push('Good productivity today. Try to minimize distractions further.');
  } else if (productivityScore >= 40) {
    insights.push('Moderate productivity. Consider blocking more distracting sites.');
  } else {
    insights.push('Low productivity detected. Review your site usage and block distractions.');
  }
  
  const totalTime = trackingData.dailyStats.productive + trackingData.dailyStats.distracting;
  const hours = Math.floor(totalTime / 3600);
  
  if (hours > 8) {
    insights.push(`You spent ${hours} hours being tracked today. Remember to take breaks!`);
  }
  
  const topSite = Array.from(trackingData.siteStats.entries())
    .sort((a, b) => b[1].time - a[1].time)[0];
  
  if (topSite) {
    const timeInMinutes = Math.floor(topSite[1].time / 60);
    insights.push(`Most time spent on ${topSite[0]} (${timeInMinutes} minutes)`);
  }
  
  return insights;
}

module.exports = router;
