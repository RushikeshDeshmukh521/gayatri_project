const express = require('express');
const router = express.Router();
const {
    createOrder,
    getUserOrders,
    getAllOrders,
    updateOrderStatus
} = require('../controllers/orderController');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');

// @route   POST /api/orders
// @desc    Create order
// @access  Private
router.post('/', auth, createOrder);

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private
router.get('/', auth, getUserOrders);

// @route   GET /api/orders/all
// @desc    Get all orders (Admin)
// @access  Private/Admin
router.get('/all', auth, isAdmin, getAllOrders);

// @route   PUT /api/orders/:id
// @desc    Update order status
// @access  Private/Admin
router.put('/:id', auth, isAdmin, updateOrderStatus);

module.exports = router;
