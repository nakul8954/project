const express = require("express");

const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../controllers/productController");

const upload = require("../middleware/uploadMiddleware");
const { protect } = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/", getProducts);

router.get("/:id", getProductById);

router.post(
    "/",
    protect,
    admin,
    upload.array("images", 5),
    createProduct
);

router.put(
    "/:id",
    protect,
    admin,
    upload.array("images", 5),
    updateProduct
);

router.delete(
    "/:id",
    protect,
    admin,
    deleteProduct
);

module.exports = router;