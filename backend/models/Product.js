const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        price: {
            type: Number,
            required: true,
        },

        brand: {
            type: String,
            required: true,
        },

        category: {
            type: String,
            required: true,
            enum: [
                "T-Shirts",
                "Shirts",
                "Jeans",
                "Hoodies",
                "Jackets",
                "Sneakers",
                "Shoes",
                "Bags",
                "Watches",
                "Accessories",
            ],
        },

        gender: {
            type: String,
            enum: ["Men", "Women", "Unisex"],
            default: "Unisex",
        },

        sizes: [
            {
                type: String,
                enum: ["XS", "S", "M", "L", "XL", "XXL"],
            },
        ],

        colors: [
            {
                type: String,
            },
        ],

        images: [
            {
                public_id: String,
                url: String,
            },
        ],

        stock: {
            type: Number,
            default: 0,
        },

        rating: {
            type: Number,
            default: 0,
        },

        numReviews: {
            type: Number,
            default: 0,
        },

        featured: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Product", productSchema);