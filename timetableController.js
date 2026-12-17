const Timetable = require('../models/Timetable');

// Default sample classes to seed if student has no schedule
const defaultSlots = [
  { day: 'Monday', subject: 'Database Management Systems', code: 'CS302', faculty: 'Dr. Sarah Connor', room: 'Lab 3 (Block A)', startTime: '09:00', endTime: '09:50' },
  { day: 'Monday', subject: 'Computer Networks', code: 'CS304', faculty: 'Prof. Alan Turing', room: 'Room 402', startTime: '10:00', endTime: '10:50' },
  { day: 'Monday', subject: 'Web Technologies', code: 'CS306', faculty: 'Dr. Tim Berners', room: 'Room 101', startTime: '11:10', endTime: '12:00' },
  
  { day: 'Tuesday', subject: 'Software Engineering', code: 'CS308', faculty: 'Prof. Grace Hopper', room: 'Room 203', startTime: '09:00', endTime: '09:50' },
  { day: 'Tuesday', subject: 'Machine Learning', code: 'CS412', faculty: 'Dr. Andrew Ng', room: 'Seminar Hall B', startTime: '10:00', endTime: '11:40' },
  { day: 'Tuesday', subject: 'Database Management Systems', code: 'CS302', faculty: 'Dr. Sarah Connor', room: 'Lab 3 (Block A)', startTime: '14:00', endTime: '15:40' },

  { day: 'Wednesday', subject: 'Computer Networks', code: 'CS304', faculty: 'Prof. Alan Turing', room: 'Room 402', startTime: '09:00', endTime: '09:50' },
  { day: 'Wednesday', subject: 'Cyber Security', code: 'CS450', faculty: 'Dr. Kevin Mitnick', room: 'Room 304', startTime: '11:10', endTime: '12:00' },
  { day: 'Wednesday', subject: 'Placement Preparation', code: 'PLACE', faculty: 'Prof. Steve Jobs', room: 'Auditorium', startTime: '15:00', endTime: '16:40' },

  { day: 'Thursday', subject: 'Software Engineering', code: 'CS308', faculty: 'Prof. Grace Hopper', room: 'Room 203', startTime: '10:00', endTime: '10:50' },
  { day: 'Thursday', subject: 'Web Technologies', code: 'CS306', faculty: 'Dr. Tim Berners', room: 'Room 101', startTime: '11:10', endTime: '12:50' },

  { day: 'Friday', subject: 'Machine Learning', code: 'CS412', faculty: 'Dr. Andrew Ng', room: 'Seminar Hall B', startTime: '09:00', endTime: '09:50' },
  { day: 'Friday', subject: 'Cyber Security', code: 'CS450', faculty: 'Dr. Kevin Mitnick', room: 'Room 304', startTime: '10:00', endTime: '10:50' },
  { day: 'Friday', subject: 'Project Lab', code: 'CS499', faculty: 'Prof. Linus Torvalds', room: 'Project Room C', startTime: '14:00', endTime: '16:40' },
];

// @desc    Get user's weekly timetable
// @route   GET /api/timetable
// @access  Private
const getTimetable = async (req, res, next) => {
  try {
    let slots = await Timetable.find({ user: req.user.id });

    // Seed default slots if first time
    if (slots.length === 0) {
      const seeded = defaultSlots.map((slot) => ({
        ...slot,
        user: req.user.id,
      }));
      slots = await Timetable.insertMany(seeded);
    }

    res.status(200).json({
      success: true,
      count: slots.length,
      data: slots,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a class slot to timetable
// @route   POST /api/timetable
// @access  Private (Admin/Faculty/Student self-manage)
const addSlot = async (req, res, next) => {
  try {
    const { day, subject, code, faculty, room, startTime, endTime } = req.body;

    const slot = await Timetable.create({
      user: req.user.id,
      day,
      subject,
      code,
      faculty,
      room,
      startTime,
      endTime,
    });

    res.status(201).json({
      success: true,
      data: slot,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a class slot
// @route   DELETE /api/timetable/:id
// @access  Private
const deleteSlot = async (req, res, next) => {
  try {
    const slot = await Timetable.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!slot) {
      return res.status(404).json({ success: false, message: 'Class slot not found or unauthorized' });
    }

    res.status(200).json({
      success: true,
      message: 'Class slot removed successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTimetable, addSlot, deleteSlot };
