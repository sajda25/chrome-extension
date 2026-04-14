const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  reportType: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  summary: {
    totalTime: {
      type: Number,
      default: 0
    },
    productiveTime: {
      type: Number,
      default: 0
    },
    distractingTime: {
      type: Number,
      default: 0
    },
    sitesVisited: {
      type: Number,
      default: 0
    },
    productivityScore: {
      type: Number,
      default: 0
    }
  },
  topSites: [{
    domain: String,
    time: Number,
    visits: Number,
    category: {
      type: String,
      enum: ['productive', 'distracting', 'neutral']
    }
  }],
  insights: [{
    type: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create compound index
ReportSchema.index({ user: 1, reportType: 1, startDate: 1 });

module.exports = mongoose.model('Report', ReportSchema);
