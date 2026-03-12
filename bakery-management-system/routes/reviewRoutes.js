const express = require('express');
const router = express.Router();
const {
    submitReview,
    getProductReviews,
    getAllReviews,
    moderateReview
} = require('../controllers/reviewController');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');

// @route   POST /api/reviews
// @desc    Submit review
// @access  Private
router.post('/', auth, submitReview);

// @route   GET /api/reviews/product/:productId
// @desc    Get approved reviews for a product
// @access  Public
router.get('/product/:productId', getProductReviews);

// @route   GET /api/reviews
// @desc    Get all reviews (Admin)
// @access  Private/Admin
router.get('/', auth, isAdmin, getAllReviews);

// @route   PUT /api/reviews/:id/moderate
// @desc    Moderate review (approve/reject/reply)
// @access  Private/Admin
router.put('/:id/moderate', auth, isAdmin, moderateReview);

module.exports = router;
