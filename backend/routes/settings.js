const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');

// @route   POST /api/settings/import
// @desc    Import user settings and data
// @access  Private
router.post('/import', protect, async (req, res) => {
  try {
    const { preferences, trackingData } = req.body;
    
    // Update user preferences
    if (preferences) {
      await User.findByIdAndUpdate(req.user._id, { preferences });
    }
    
    // Import tracking data if provided
    if (trackingData && Array.isArray(trackingData)) {
      const TrackingData = require('../models/TrackingData');
      
      for (const data of trackingData) {
        await TrackingData.findOneAndUpdate(
          { user: req.user._id, date: new Date(data.date) },
          { 
            dailyStats: data.dailyStats,
            siteStats: data.siteStats,
            user: req.user._id
          },
          { upsert: true, new: true }
        );
      }
    }
    
    res.json({
      success: true,
      message: 'Data imported successfully'
    });
  } catch (error) {
    console.error('Import error:', error);
    res.status(500).json({
      success: false,
      message: 'Error importing data',
      error: error.message
    });
  }
});

// @route   GET /api/settings/export
// @desc    Export all user data
// @access  Private
router.get('/export', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const TrackingData = require('../models/TrackingData');
    const trackingData = await TrackingData.find({ user: req.user._id });
    
    const exportData = {
      user: {
        email: user.email,
        preferences: user.preferences,
        createdAt: user.createdAt
      },
      trackingData: trackingData.map(data => ({
        date: data.date,
        dailyStats: data.dailyStats,
        siteStats: Object.fromEntries(data.siteStats)
      })),
      exportDate: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: exportData
    });
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({
      success: false,
      message: 'Error exporting data',
      error: error.message
    });
  }
});

module.exports = router;
