const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');

// @route   GET /api/user/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    res.json({
      success: true,
      data: {
        id: user._id,
        email: user.email,
        preferences: user.preferences,
        createdAt: user.createdAt,
        lastSync: user.lastSync
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching profile',
      error: error.message
    });
  }
});

// @route   PUT /api/user/preferences
// @desc    Update user preferences
// @access  Private
router.put('/preferences', protect, async (req, res) => {
  try {
    const updates = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { preferences: updates },
      { new: true, runValidators: true }
    );
    
    res.json({
      success: true,
      message: 'Preferences updated successfully',
      data: user.preferences
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating preferences',
      error: error.message
    });
  }
});

// @route   GET /api/user/stats
// @desc    Get user statistics summary
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const TrackingData = require('../models/TrackingData');
    
    // Get all tracking data for the user
    const allData = await TrackingData.find({ user: req.user._id });
    
    // Calculate total stats
    let totalProductive = 0;
    let totalDistracting = 0;
    let totalDaysTracked = allData.length;
    
    allData.forEach(data => {
      totalProductive += data.dailyStats.productive;
      totalDistracting += data.dailyStats.distracting;
    });
    
    const totalTime = totalProductive + totalDistracting;
    const avgProductivityScore = totalTime > 0 
      ? Math.round((totalProductive / totalTime) * 100) 
      : 0;
    
    res.json({
      success: true,
      data: {
        totalTime,
        totalProductive,
        totalDistracting,
        totalDaysTracked,
        avgProductivityScore,
        lastSync: req.user.lastSync
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

module.exports = router;
