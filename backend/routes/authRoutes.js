const express = require("express");

const {
    register,
    login,
    getProfile,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/profile", protect, getProfile);

router.get("/admin", protect, admin, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome Admin",
    });
});

module.exports = router;