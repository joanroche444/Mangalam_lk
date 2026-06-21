const express = require('express');
const { assignSeat, getSeating, resetSeating } = require('../controllers/seatingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, assignSeat);
router.get('/:projectId', protect, getSeating);
router.delete('/reset/:projectId', protect, resetSeating);

module.exports = router;
