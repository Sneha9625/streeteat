const express = require('express');
const { getVendors, getVendorById, addMenuItem, updateMenuItem } = require('../controllers/vendorController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getVendors);
router.get('/:vendorId', getVendorById);
router.post('/:vendorId/menu', authMiddleware, addMenuItem);
router.put('/:vendorId/menu/:itemId', authMiddleware, updateMenuItem);

module.exports = router;
