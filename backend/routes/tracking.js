const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const TrackingData = require('../models/TrackingData');
const User = require('../models/User');

// @route   POST /api/tracking/sync
// @desc    Sync tracking data from extension
// @access  Private
router.post('/sync', protect, async (req, res) => {
  try {
    const { siteStats, dailyStats, date } = req.body;
    
    // Get date without time for daily grouping
    const trackingDate = new Date(date);
    trackingDate.setHours(0, 0, 0, 0);
    
    // Find existing tracking data or create new
    let trackingData = await TrackingData.findOne({
      user: req.user._id,
      date: trackingDate
    });
    
    if (trackingData) {
      // Update existing data
      trackingData.dailyStats = dailyStats;
      trackingData.siteStats = siteStats;
      await trackingData.save();
    } else {
      // Create new tracking data
      trackingData = await TrackingData.create({
        user: req.user._id,
        date: trackingDate,
        dailyStats,
        siteStats
      });
    }
    
    // Update user's last sync time
    await User.findByIdAndUpdate(req.user._id, {
      lastSync: new Date()
    });
    
    res.json({
      success: true,
      message: 'Data synced successfully',
      data: trackingData
    });
  } catch (error) {
    console.error('Sync error:', error);
    res.status(500).json({
      success: false,
      message: 'Error syncing data',
      error: error.message
    });
  }
});

// @route   GET /api/tracking/data
// @desc    Get tracking data for a date range
// @access  Private
router.get('/data', protect, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const query = { user: req.user._id };
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const trackingData = await TrackingData.find(query).sort({ date: -1 });
    
    res.json({
      success: true,
      count: trackingData.length,
      data: trackingData
    });
  } catch (error) {
    console.error('Get data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tracking data',
      error: error.message
    });
  }
});

// @route   GET /api/tracking/today
// @desc    Get today's tracking data
// @access  Private
router.get('/today', protect, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const trackingData = await TrackingData.findOne({
      user: req.user._id,
      date: today
    });
    
    res.json({
      success: true,
      data: trackingData || {
        dailyStats: { productive: 0, distracting: 0 },
        siteStats: {}
      }
    });
  } catch (error) {
    console.error('Get today error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching today\'s data',
      error: error.message
    });
  }
});

// @route   DELETE /api/tracking/data/:date
// @desc    Delete tracking data for a specific date
// @access  Private
router.delete('/data/:date', protect, async (req, res) => {
  try {
    const date = new Date(req.params.date);
    date.setHours(0, 0, 0, 0);
    
    const result = await TrackingData.findOneAndDelete({
      user: req.user._id,
      date: date
    });
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'No data found for this date'
      });
    }
    
    res.json({
      success: true,
      message: 'Data deleted successfully'
    });
  } catch (error) {
    console.error('Delete data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting data',
      error: error.message
    });
  }
});

module.exports = router;
