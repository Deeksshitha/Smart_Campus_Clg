const Notification = require('../models/Notification');

// Default sample notifications to seed if none exist
const defaultNotifications = [
  { title: 'End Semester Exam Schedule', message: 'The end semester examination schedule has been posted. Exams will start from November 15th.', category: 'Exam' },
  { title: 'Mega Placement Drive - Google', message: 'Google is visiting our campus next Friday for Software Engineering roles. Registrations close by Wednesday.', category: 'Placement' },
  { title: 'Annual Cultural Fest - Rhythm 2026', message: 'Rhythm 2026 dates are finalized for October 24th-26th. Auditions start next week!', category: 'Event' },
  { title: 'Holiday Announcement', message: 'The campus will remain closed this Saturday for maintenance work.', category: 'General' },
];

// @desc    Get all notifications with read status
// @route   GET /api/notifications
// @access  Private
const getNotifications = async (req, res, next) => {
  try {
    let notifications = await Notification.find().sort({ createdAt: -1 });

    // Seed default notifications if empty
    if (notifications.length === 0) {
      // Find an admin user or use current user as creator placeholder
      const seeded = defaultNotifications.map((notif) => ({
        ...notif,
        createdBy: req.user.id,
        readBy: [],
      }));
      notifications = await Notification.insertMany(seeded);
      // Sort again by date
      notifications.sort((a, b) => b.createdAt - a.createdAt);
    }

    // Map to include an isRead field for the frontend
    const data = notifications.map((notif) => {
      const isRead = notif.readBy.some((id) => id.toString() === req.user.id.toString());
      return {
        _id: notif._id,
        title: notif.title,
        message: notif.message,
        category: notif.category,
        createdAt: notif.createdAt,
        isRead,
      };
    });

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get count of unread notifications
// @route   GET /api/notifications/unread/count
// @access  Private
const getUnreadCount = async (req, res, next) => {
  try {
    const userId = req.user.id;
    // Count how many notifications do not contain userId in readBy
    const notifications = await Notification.find();
    
    // Seed defaults if empty so user gets initial alerts
    if (notifications.length === 0) {
      const seeded = defaultNotifications.map((notif) => ({
        ...notif,
        createdBy: req.user.id,
        readBy: [],
      }));
      await Notification.insertMany(seeded);
      return res.status(200).json({ success: true, count: seeded.length });
    }

    const count = notifications.filter((notif) => 
      !notif.readBy.some((id) => id.toString() === userId.toString())
    ).length;

    res.status(200).json({
      success: true,
      count,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark a notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
const markAsRead = async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }

    // Add user to readBy array if not already there
    const userId = req.user.id;
    if (!notification.readBy.some((id) => id.toString() === userId.toString())) {
      notification.readBy.push(userId);
      await notification.save();
    }

    res.status(200).json({
      success: true,
      message: 'Notification marked as read',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new notification (Admin/Faculty only)
// @route   POST /api/notifications
// @access  Private
const createNotification = async (req, res, next) => {
  try {
    const { title, message, category } = req.body;

    const notification = await Notification.create({
      title,
      message,
      category,
      createdBy: req.user.id,
      readBy: [],
    });

    // Real-time Push via Socket.IO
    const io = req.app.get('io');
    if (io) {
      io.emit('new_notification', {
        _id: notification._id,
        title: notification.title,
        message: notification.message,
        category: notification.category,
        createdAt: notification.createdAt,
        isRead: false,
      });
    }

    res.status(201).json({
      success: true,
      data: notification,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getNotifications, getUnreadCount, markAsRead, createNotification };
