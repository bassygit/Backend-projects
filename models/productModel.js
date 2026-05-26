import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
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
                        min: 0,
            },
            category: {
                        type: String,
                        required: true,
                        enum: ["caps", "shirts", "jean jackets", "denims", "hoodies", "shoes"],
            },
            sizes: {
                        type: [String],
                        enum: ["S", "M", "L", "XL", "XXL"],
            },
            colors: {
                        type: [String],
                        enum: ["Black", "White", "Red", "Blue", "Brown"],
            },
            stock: {
                        type: Number,
                        required: true,
                        default: 0,
            },
            images: [{ type: String }],
            ratings: {
                        average: { type: Number, default: 0 },
                        count: { type: Number, default: 0 },
            },
            createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
},
            { timestamps: true },
);

const Product = mongoose.model("Product", productSchema);

export default Product;

