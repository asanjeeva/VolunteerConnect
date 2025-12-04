const mongoose = require('mongoose');

const signupSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  status: {
    type: String,
    enum: ['registered', 'attended', 'cancelled', 'no-show'],
    default: 'registered'
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  signupDate: {
    type: Date,
    default: Date.now
  }
});

// Compound index to prevent duplicate signups
signupSchema.index({ user: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Signup', signupSchema);
