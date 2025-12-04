const express = require('express');
const router = express.Router();
const Signup = require('../models/Signup');
const Event = require('../models/Event');
const { protect } = require('../middleware/auth');

// @route   POST /api/signups
// @desc    Sign up for an event
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { eventId, notes } = req.body;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if event is active
    if (!event.isActive) {
      return res.status(400).json({
        success: false,
        message: 'This event is no longer active'
      });
    }

    // Check if spots are available
    if (event.spotsAvailable <= 0) {
      return res.status(400).json({
        success: false,
        message: 'No spots available for this event'
      });
    }

    // Check for duplicate signup
    const existingSignup = await Signup.findOne({
      user: req.user._id,
      event: eventId
    });

    if (existingSignup) {
      return res.status(400).json({
        success: false,
        message: 'You have already signed up for this event'
      });
    }

    // Create signup
    const signup = await Signup.create({
      user: req.user._id,
      event: eventId,
      notes: notes || ''
    });

    // Decrease available spots
    await Event.findByIdAndUpdate(eventId, {
      $inc: { spotsAvailable: -1 }
    });

    // Populate event details for response
    await signup.populate('event');

    res.status(201).json({
      success: true,
      message: 'Successfully signed up for the event',
      data: signup
    });
  } catch (error) {
    console.error('Signup error:', error);
    
    // Handle duplicate key error (backup check)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'You have already signed up for this event'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error during signup'
    });
  }
});

// @route   GET /api/signups/my
// @desc    Get current user's signups
// @access  Private
router.get('/my', protect, async (req, res) => {
  try {
    const { status } = req.query;

    let query = { user: req.user._id };

    // Filter by status if provided
    if (status) {
      query.status = status;
    }

    const signups = await Signup.find(query)
      .populate('event')
      .sort({ signupDate: -1 });

    // Separate into upcoming and past events
    const now = new Date();
    const upcoming = [];
    const past = [];

    signups.forEach(signup => {
      if (signup.event && signup.event.date) {
        if (new Date(signup.event.date) >= now) {
          upcoming.push(signup);
        } else {
          past.push(signup);
        }
      }
    });

    res.json({
      success: true,
      count: signups.length,
      data: {
        all: signups,
        upcoming,
        past
      }
    });
  } catch (error) {
    console.error('Get signups error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching signups'
    });
  }
});

// @route   GET /api/signups/check/:eventId
// @desc    Check if user is signed up for an event
// @access  Private
router.get('/check/:eventId', protect, async (req, res) => {
  try {
    const signup = await Signup.findOne({
      user: req.user._id,
      event: req.params.eventId
    });

    res.json({
      success: true,
      isSignedUp: !!signup,
      data: signup
    });
  } catch (error) {
    console.error('Check signup error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/signups/:id
// @desc    Cancel a signup
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const signup = await Signup.findById(req.params.id);

    if (!signup) {
      return res.status(404).json({
        success: false,
        message: 'Signup not found'
      });
    }

    // Make sure user owns the signup
    if (signup.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to cancel this signup'
      });
    }

    // Check if event is in the future
    const event = await Event.findById(signup.event);
    if (event && new Date(event.date) < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel signup for past events'
      });
    }

    // Increase available spots
    if (event) {
      await Event.findByIdAndUpdate(signup.event, {
        $inc: { spotsAvailable: 1 }
      });
    }

    // Delete the signup
    await signup.deleteOne();

    res.json({
      success: true,
      message: 'Signup cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel signup error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while cancelling signup'
    });
  }
});

module.exports = router;
