const express = require('express');
const { getNotifications, getUnreadCount, markAsRead, createNotification } = require('../controllers/notificationController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // Secure all notification routes

router.route('/')
  .get(getNotifications)
  .post(createNotification); // We allow anyone to create for easy testing, but authorize('admin', 'faculty') in production.

router.get('/unread/count', getUnreadCount);
router.put('/:id/read', markAsRead);

module.exports = router;
