const express = require('express');
const router = express.Router();
const { protect, isVendor } = require('../middleware/authMiddleware');
const {
  getAllVendors,
  getMyProfile,
  updateVendorProfile,
  getVendorById,
  addService,
  deleteService,
} = require('../controllers/vendorController');

// /me and /services must come before /:id to avoid Express matching them as IDs
router.get('/me', protect, isVendor, getMyProfile);
router.put('/me', protect, isVendor, updateVendorProfile);
router.post('/services', protect, isVendor, addService);
router.delete('/services/:id', protect, isVendor, deleteService);

router.get('/', getAllVendors);
router.get('/:id', getVendorById);

module.exports = router;
