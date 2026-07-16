const Product = require("../models/Product");

const createProduct = async (req, res) => {
    try {
        const images = [];

        if (req.files && req.files.length > 0) {
            req.files.forEach((file) => {
                images.push({
                    public_id: file.filename || "",
                    url: file.path,
                });
            });
        }

        const product = await Product.create({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            brand: req.body.brand,
            category: req.body.category,
            gender: req.body.gender,
            sizes: req.body.sizes ? req.body.sizes.split(",") : [],
            colors: req.body.colors ? req.body.colors.split(",") : [],
            stock: req.body.stock,
            featured: req.body.featured || false,
            images,
        });

        res.status(201).json({
            success: true,
            product,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getProducts = async (req, res) => {
    try {
        const filter = {};

        if (req.query.keyword) {
            filter.name = {
                $regex: req.query.keyword,
                $options: "i",
            };
        }

        if (req.query.category) {
            filter.category = req.query.category;
        }

        if (req.query.gender) {
            filter.gender = req.query.gender;
        }

        if (req.query.featured === "true") {
            filter.featured = true;
        }

        const products = await Product.find(filter).sort({
            createdAt: -1,
        });

        res.status(200).json({
            success: true,
            count: products.length,
            products,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found",
            });
        }

        res.status(200).json({
            success: true,
            product,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        let product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found",
            });
        }

        const data = {
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            brand: req.body.brand,
            category: req.body.category,
            gender: req.body.gender,
            sizes: req.body.sizes ? req.body.sizes.split(",") : product.sizes,
            colors: req.body.colors ? req.body.colors.split(",") : product.colors,
            stock: req.body.stock,
            featured: req.body.featured,
        };

        if (req.files && req.files.length > 0) {
            data.images = req.files.map((file) => ({
                public_id: file.filename || "",
                url: file.path,
            }));
        }

        product = await Product.findByIdAndUpdate(req.params.id, data, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            success: true,
            product,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found",
            });
        }

        await product.deleteOne();

        res.status(200).json({
            success: true,
            message: "Product Deleted Successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
};