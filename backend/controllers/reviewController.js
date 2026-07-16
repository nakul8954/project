const Review = require("../models/Review");
const Product = require("../models/Product");

const addReview = async (req, res) => {
    try {
        const { product, rating, comment } = req.body;

        const alreadyReviewed = await Review.findOne({
            product,
            user: req.user.id,
        });

        if (alreadyReviewed) {
            return res.status(400).json({
                success: false,
                message: "You have already reviewed this product",
            });
        }

        const review = await Review.create({
            product,
            user: req.user.id,
            rating,
            comment,
        });

        await updateProductRating(product);

        res.status(201).json({
            success: true,
            review,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getProductReviews = async (req, res) => {
    try {
        const reviews = await Review.find({
            product: req.params.productId,
        }).populate("user", "name");

        res.status(200).json({
            success: true,
            count: reviews.length,
            reviews,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateReview = async (req, res) => {
    try {
        const review = await Review.findOne({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review Not Found",
            });
        }

        review.rating = req.body.rating;
        review.comment = req.body.comment;

        await review.save();

        await updateProductRating(review.product);

        res.status(200).json({
            success: true,
            review,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteReview = async (req, res) => {
    try {
        const review = await Review.findOne({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review Not Found",
            });
        }

        const productId = review.product;

        await review.deleteOne();

        await updateProductRating(productId);

        res.status(200).json({
            success: true,
            message: "Review Deleted Successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateProductRating = async (productId) => {
    const reviews = await Review.find({ product: productId });

    const totalRating = reviews.reduce(
        (sum, review) => sum + review.rating,
        0
    );

    const averageRating =
        reviews.length > 0 ? totalRating / reviews.length : 0;

    await Product.findByIdAndUpdate(productId, {
        rating: averageRating,
        numReviews: reviews.length,
    });
};

module.exports = {
    addReview,
    getProductReviews,
    updateReview,
    deleteReview,
};