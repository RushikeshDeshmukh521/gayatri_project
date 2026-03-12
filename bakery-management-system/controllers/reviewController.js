const Review = require('../models/Review');
const Product = require('../models/Product');
const User = require('../models/User');

// @desc    Submit a review
// @route   POST /api/reviews
// @access  Private
const submitReview = async (req, res) => {
    try {
        const { productId, rating, comment } = req.body;

        // Validation
        if (!productId || !rating) {
            return res.status(400).json({ message: 'Please provide product ID and rating' });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ message: 'Rating must be between 1 and 5' });
        }

        // Check if product exists
        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        const review = await Review.create({
            userId: req.user.id,
            productId,
            rating,
            comment: comment || '',
            status: 'Pending' // All reviews pending by default
        });

        res.status(201).json({
            success: true,
            message: 'Review submitted successfully. It will appear after admin approval.',
            review
        });
    } catch (error) {
        console.error('Submit review error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get reviews for a product
// @route   GET /api/reviews/product/:productId
// @access  Public
const getProductReviews = async (req, res) => {
    try {
        const reviews = await Review.findAll({
            where: {
                productId: req.params.productId,
                status: 'Approved' // Only show approved reviews
            },
            include: [
                {
                    model: User,
                    attributes: ['id', 'name']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            count: reviews.length,
            reviews
        });
    } catch (error) {
        console.error('Get product reviews error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all reviews (Admin)
// @route   GET /api/reviews
// @access  Private/Admin
const getAllReviews = async (req, res) => {
    try {
        const reviews = await Review.findAll({
            include: [
                {
                    model: User,
                    attributes: ['id', 'name', 'email']
                },
                {
                    model: Product,
                    attributes: ['id', 'name']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            count: reviews.length,
            reviews
        });
    } catch (error) {
        console.error('Get all reviews error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Moderate review (approve/reject)
// @route   PUT /api/reviews/:id/moderate
// @access  Private/Admin
const moderateReview = async (req, res) => {
    try {
        const { status, reply } = req.body;

        if (!status) {
            return res.status(400).json({ message: 'Please provide status (Approved/Rejected)' });
        }

        if (!['Approved', 'Rejected', 'Pending'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const review = await Review.findByPk(req.params.id);

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        await review.update({
            status,
            reply: reply || review.reply
        });

        res.json({
            success: true,
            message: `Review ${status.toLowerCase()} successfully`,
            review
        });
    } catch (error) {
        console.error('Moderate review error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    submitReview,
    getProductReviews,
    getAllReviews,
    moderateReview
};
