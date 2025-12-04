const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide event title'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide event description'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  mission: {
    type: String,
    required: [true, 'Please provide the mission statement'],
    maxlength: [500, 'Mission cannot exceed 500 characters']
  },
  volunteerType: {
    type: String,
    required: [true, 'Please specify the type of volunteering'],
    enum: ['Community Service', 'Environmental', 'Education', 'Healthcare', 'Animal Welfare', 'Food Bank', 'Elderly Care', 'Youth Mentoring', 'Disaster Relief', 'Other']
  },
  date: {
    type: Date,
    required: [true, 'Please provide event date']
  },
  startTime: {
    type: String,
    required: [true, 'Please provide start time']
  },
  endTime: {
    type: String,
    required: [true, 'Please provide end time']
  },
  location: {
    address: {
      type: String,
      required: [true, 'Please provide address']
    },
    city: {
      type: String,
      required: [true, 'Please provide city']
    },
    state: {
      type: String,
      required: [true, 'Please provide state']
    },
    zipCode: {
      type: String,
      required: [true, 'Please provide zip code']
    }
  },
  hoursNeeded: {
    type: Number,
    required: [true, 'Please specify volunteer hours needed'],
    min: [1, 'Minimum 1 hour required']
  },
  spotsAvailable: {
    type: Number,
    required: [true, 'Please specify available spots'],
    min: [0, 'Spots cannot be negative']
  },
  spotsTotal: {
    type: Number,
    required: [true, 'Please specify total spots']
  },
  organization: {
    type: String,
    required: [true, 'Please provide organization name']
  },
  contactEmail: {
    type: String,
    required: [true, 'Please provide contact email'],
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email'
    ]
  },
  requirements: {
    type: [String],
    default: []
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Virtual for formatted location
eventSchema.virtual('fullLocation').get(function() {
  return `${this.location.address}, ${this.location.city}, ${this.location.state} ${this.location.zipCode}`;
});

// Ensure virtuals are included in JSON
eventSchema.set('toJSON', { virtuals: true });
eventSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Event', eventSchema);
