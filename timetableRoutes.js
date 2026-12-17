const express = require('express');
const { getTimetable, addSlot, deleteSlot } = require('../controllers/timetableController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // Secure all schedule endpoints

router.route('/')
  .get(getTimetable)
  .post(addSlot);

router.route('/:id')
  .delete(deleteSlot);

module.exports = router;
