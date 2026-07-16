const express = require("express");
const {
    createOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus,
    deleteOrder,
} = require("../controllers/orderController");

const {protect} = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/", protect, createOrder);

router.get("/myorders", protect, getMyOrders);

router.get("/:id", protect, getOrderById);

router.get("/", protect, admin, getAllOrders);

router.put("/:id", protect, admin, updateOrderStatus);

router.delete("/:id", protect, admin, deleteOrder);

module.exports = router;