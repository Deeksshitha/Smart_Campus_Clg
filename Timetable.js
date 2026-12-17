const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      required: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      trim: true,
    },
    faculty: {
      type: String,
      required: true,
      trim: true,
    },
    room: {
      type: String,
      required: true,
      trim: true,
    },
    startTime: {
      type: String, // HH:MM format (24 hour), e.g. "09:00"
      required: true,
    },
    endTime: {
      type: String, // HH:MM format (24 hour), e.g. "09:50"
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Helper to check if a class is currently active
timetableSchema.methods.isActiveNow = function () {
  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const currentDay = days[now.getDay()];

  if (currentDay !== this.day) return false;

  const currentHour = now.getHours();
  const currentMin = now.getMinutes();
  const currentTimeVal = currentHour * 60 + currentMin;

  const [startHour, startMin] = this.startTime.split(':').map(Number);
  const [endHour, endMin] = this.endTime.split(':').map(Number);

  const startTimeVal = startHour * 60 + startMin;
  const endTimeVal = endHour * 60 + endMin;

  return currentTimeVal >= startTimeVal && currentTimeVal <= endTimeVal;
};

const Timetable = mongoose.model('Timetable', timetableSchema);
module.exports = Timetable;
