import Event from '../models/Event.js';
import Volunteer from '../models/Volunteer.js';

// @desc    Get all events
// @route   GET /api/events
// @access  Private
export const getEvents = async (req, res) => {
  try {
    const { status, category } = req.query;
    
    let query = {};
    
    if (status) {
      query.status = status;
    }
    
    if (category) {
      query.category = category;
    }

    const events = await Event.find(query)
      .populate('volunteersRegistered.volunteer', 'name email')
      .populate('createdBy', 'name email')
      .sort('-date');

    res.status(200).json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Private
export const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('volunteersRegistered.volunteer')
      .populate('createdBy', 'name email');

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create event
// @route   POST /api/events
// @access  Private
export const createEvent = async (req, res) => {
  try {
    req.body.createdBy = req.user.id;
    
    const event = await Event.create(req.body);

    res.status(201).json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Remove event from all volunteers
    await Volunteer.updateMany(
      { eventsAttended: event._id },
      { $pull: { eventsAttended: event._id } }
    );

    await Event.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Register volunteer to event
// @route   POST /api/events/:id/register
// @access  Private
export const registerVolunteer = async (req, res) => {
  try {
    const { volunteerId } = req.body;
    
    const event = await Event.findById(req.params.id);
    const volunteer = await Volunteer.findById(volunteerId);

    if (!event || !volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Event or Volunteer not found'
      });
    }

    // Check if already registered
    const alreadyRegistered = event.volunteersRegistered.some(
      v => v.volunteer.toString() === volunteerId
    );

    if (alreadyRegistered) {
      return res.status(400).json({
        success: false,
        message: 'Volunteer already registered for this event'
      });
    }

    // Add to event
    event.volunteersRegistered.push({
      volunteer: volunteerId
    });
    await event.save();

    // Add to volunteer
    volunteer.eventsAttended.push(event._id);
    await volunteer.save();

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};