const express = require("express");

const {
    addReview,
    getProductReviews,
    updateReview,
    deleteReview,
} = require("../controllers/reviewController");

const {protect} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, addReview);

router.get("/:productId", getProductReviews);

router.put("/:id", protect, updateReview);

router.delete("/:id", protect, deleteReview);

module.exports = router;