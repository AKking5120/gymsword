const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { placeOrder, getUserOrders, getOrderById, getAllOrders, updateOrderStatus, getOrderTracking, getOrderHistory, getPublicOrderTracking, getInvoiceDownload, cancelOrder } = require('../controllers/orderController');

const publicTrackerLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, message: { success: false, message: 'Too many tracking requests, please try again later' } });

// Public routes (no auth required)
router.get('/track/:orderNumber', publicTrackerLimiter, getPublicOrderTracking);
router.get('/invoice/:orderNumber', publicTrackerLimiter, getInvoiceDownload);

router.use(protect);
router.post('/', placeOrder);
router.get('/', getUserOrders);
router.get('/admin/all', adminOnly, getAllOrders);
router.get('/admin/track/:orderNumber', adminOnly, getOrderTracking);
router.put('/admin/:id/status', adminOnly, updateOrderStatus);
router.get('/:id/history', getOrderHistory);
router.put('/:id/cancel', cancelOrder);
router.get('/:id', getOrderById);

module.exports = router;
