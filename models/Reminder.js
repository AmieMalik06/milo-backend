const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  userPhone: {
    type: String,
    required: true,
    index: true
  },
  message: {
    type: String,
    required: true
  },
  scheduledTime: {
    type: Date,
    required: true,
    index: true
  },
  status: {
    type: String,
    enum: ['pending', 'sent', 'failed'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  sentAt: {
    type: Date
  }
});

reminderSchema.index({ status: 1, scheduledTime: 1 });

module.exports = mongoose.model('Reminder', reminderSchema);
