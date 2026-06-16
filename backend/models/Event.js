import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Event description is required']
  },
  date: {
    type: Date,
    required: [true, 'Event date is required']
  },
  endDate: {
    type: Date
  },
  location: {
    address: String,
    city: String,
    state: String
  },
  volunteersNeeded: {
    type: Number,
    default: 10
  },
  volunteersRegistered: [{
    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Volunteer'
    },
    registeredAt: {
      type: Date,
      default: Date.now
    },
    attended: {
      type: Boolean,
      default: false
    },
    hoursContributed: {
      type: Number,
      default: 0
    }
  }],
  category: {
    type: String,
    enum: ['education', 'environment', 'health', 'community', 'other'],
    default: 'community'
  },
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/400x200'
  }
}, {
  timestamps: true
});

export default mongoose.model('Event', eventSchema);