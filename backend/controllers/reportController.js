import Volunteer from '../models/Volunteer.js';
import Event from '../models/Event.js';

// @desc    Get dashboard stats
// @route   GET /api/reports/stats
// @access  Private
export const getDashboardStats = async (req, res) => {
  try {
    const totalVolunteers = await Volunteer.countDocuments();
    const activeVolunteers = await Volunteer.countDocuments({ status: 'active' });
    const pendingVolunteers = await Volunteer.countDocuments({ status: 'pending' });
    
    const totalEvents = await Event.countDocuments();
    const upcomingEvents = await Event.countDocuments({ status: 'upcoming' });
    const completedEvents = await Event.countDocuments({ status: 'completed' });
    
    const totalHours = await Volunteer.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: '$hoursContributed' }
        }
      }
    ]);

    const recentVolunteers = await Volunteer.find()
      .sort('-createdAt')
      .limit(5);

    const recentEvents = await Event.find()
      .sort('-createdAt')
      .limit(5)
      .populate('createdBy', 'name');

    res.status(200).json({
      success: true,
      data: {
        volunteers: {
          total: totalVolunteers,
          active: activeVolunteers,
          pending: pendingVolunteers
        },
        events: {
          total: totalEvents,
          upcoming: upcomingEvents,
          completed: completedEvents
        },
        totalHours: totalHours[0]?.total || 0,
        recentVolunteers,
        recentEvents
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get volunteer growth report
// @route   GET /api/reports/volunteer-growth
// @access  Private
export const getVolunteerGrowth = async (req, res) => {
  try {
    const growth = await Volunteer.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$joinedDate' },
            month: { $month: '$joinedDate' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      },
      {
        $limit: 12
      }
    ]);

    res.status(200).json({
      success: true,
      data: growth
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get event category distribution
// @route   GET /api/reports/event-categories
// @access  Private
export const getEventCategories = async (req, res) => {
  try {
    const categories = await Event.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get top volunteers
// @route   GET /api/reports/top-volunteers
// @access  Private
export const getTopVolunteers = async (req, res) => {
  try {
    const topVolunteers = await Volunteer.find()
      .sort('-hoursContributed')
      .limit(10)
      .select('name email hoursContributed eventsAttended');

    res.status(200).json({
      success: true,
      data: topVolunteers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};