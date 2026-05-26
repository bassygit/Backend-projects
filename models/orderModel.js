import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
            product: {
                        type: mongoose.Schema.Types.ObjectId,
                        ref: 'Product'
            },
            name: String, // snapshot
            quantity: Number,
            price: Number
});

const orderSchema = new mongoose.Schema({
            user: {
                        type: mongoose.Schema.Types.ObjectId,
                        ref: 'User',
                        required: true
            },
            items: [orderItemSchema],

            totalAmount: {
                        type: Number,
                        required: true
            },
            shippingAddress: {
                        street: String,
                        city: String,
                        state: String,
                        country: String
            },
            status: {
                        type: String,
                        enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
                        default: 'pending'
            },
            paymentStatus: {
                        type: String,
                        enum: ['unpaid', 'paid'],
                        default: 'unpaid'
            },
            paymentRef: {
                        type: String
            } // optional: transaction reference

}, {
            timestamps: true
});

const Order = mongoose.model('Order', orderSchema,);

export default Order;