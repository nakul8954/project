const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        orderItems: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: true,
                },

                name: {
                    type: String,
                    required: true,
                },

                image: {
                    type: String,
                    required: true,
                },

                price: {
                    type: Number,
                    required: true,
                },

                quantity: {
                    type: Number,
                    required: true,
                    default: 1,
                },

                size: {
                    type: String,
                    default: "",
                },

                color: {
                    type: String,
                    default: "",
                },
            },
        ],

        shippingAddress: {
            fullName: {
                type: String,
                required: true,
            },

            phone: {
                type: String,
                required: true,
            },

            address: {
                type: String,
                required: true,
            },

            city: {
                type: String,
                required: true,
            },

            state: {
                type: String,
                required: true,
            },

            pincode: {
                type: String,
                required: true,
            },
        },

        paymentMethod: {
            type: String,
            default: "Cash On Delivery",
        },

        paymentStatus: {
            type: String,
            enum: ["Pending", "Paid", "Failed"],
            default: "Pending",
        },

        orderStatus: {
            type: String,
            enum: [
                "Processing",
                "Packed",
                "Shipped",
                "Out For Delivery",
                "Delivered",
                "Cancelled",
            ],
            default: "Processing",
        },

        itemsPrice: {
            type: Number,
            required: true,
            default: 0,
        },

        shippingPrice: {
            type: Number,
            default: 0,
        },

        taxPrice: {
            type: Number,
            default: 0,
        },

        totalPrice: {
            type: Number,
            required: true,
            default: 0,
        },

        deliveredAt: Date,

        paidAt: Date,
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Order", orderSchema);