const mongoose = require('mongoose');

const TrackingDataSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  date: {
    type: Date,
    required: true,
    index: true
  },
  dailyStats: {
    productive: {
      type: Number,
      default: 0
    },
    distracting: {
      type: Number,
      default: 0
    }
  },
  siteStats: {
    type: Map,
    of: {
      time: Number,
      visits: Number,
      lastVisit: Date
    },
    default: {}
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp on save
TrackingDataSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Create compound index for user and date
TrackingDataSchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('TrackingData', TrackingDataSchema);
