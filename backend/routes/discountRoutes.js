const express = require('express');
const { getDiscountStatus, setDiscountStatus } = require('../controllers/discountController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/status', authMiddleware, getDiscountStatus);
router.post('/status', authMiddleware, setDiscountStatus);

module.exports = router;
