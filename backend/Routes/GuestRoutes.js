const express = require('express');
const { createGuest, getGuests, deleteGuest } = require('../controllers/GuestController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createGuest);
router.get('/:projectId', protect, getGuests);
router.delete('/:id', protect, deleteGuest);

module.exports = router;
