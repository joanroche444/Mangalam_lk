const express = require('express');
const { createSchedule, getAllSchedules, getSchedules, deleteSchedule } = require('../controllers/scheduleController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createSchedule);
router.get('/', protect, getAllSchedules);
router.get('/:projectId', protect, getSchedules);
router.delete('/:id', protect, deleteSchedule);

module.exports = router;
