import Order from '../models/orderModel.js';
import Cart from '../models/cartModel.js';
import Product from '../models/productModel.js'

//PLACE ORDER FROM CURRENT CART
export const placeOrder = async (req, res) => {
            try {
                        const { shippingAddress } = req.body;

                        const cart = await Cart.findOne({ user: req.user.id });

                        if (!cart) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Cart not found"
                                    });
                        }

                        if (cart.items.length === 0) {
                                    return res.status(400).json({
                                                success: false,
                                                message: "Your cart is empty"
                                    });
                        }

                        const orderItems = cart.items.map((item) => ({
                                    product: item.product,
                                    name: item.name,
                                    price: item.price,
                                    quantity: item.quantity,
                                    image: item.image
                        }));

                        // CHECK STOCK BEFORE CREATING ORDER
                        for (const item of orderItems) {
                                    const product = await Product.findById(item.product)

                                    if (!product) {
                                                return res.status(404).json({
                                                            success: false,
                                                            message: `Product not found`
                                                })
                                    }

                                    if (product.stock < item.quantity) {
                                                return res.status(400).json({
                                                            success: false,
                                                            message: `Only ${product.stock} items left in stock for ${product.name}`
                                                })
                                    }

                                    if (product.stock === 0) {
                                                return res.status(400).json({
                                                            success: false,
                                                            message: `${product.name} is out of stock`
                                                })
                                    }
                        }

                        // create the order
                        const order = await Order.create({
                                    user: req.user.id,
                                    items: orderItems,
                                    totalAmount: cart.totalAmount,
                                    shippingAddress,
                                    status: 'pending',
                                    paymentStatus: 'unpaid'
                        });

                        // REDUCE STOCK AFTER ORDER IS CREATED
                        for (const item of orderItems) {
                                    await Product.findByIdAndUpdate(
                                                item.product,
                                                { $inc: { stock: -item.quantity } }
                                    )
                        }

                        // clear the cart after order is placed
                        cart.items = [];
                        cart.totalAmount = 0;
                        await cart.save();

                        return res.status(201).json({
                                    success: true,
                                    message: "Order placed successfully",
                                    data: order
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while placing order"
                        });
            }
};

//GET ORDERS FOR LOGGED IN USER
export const getUserOrders = async (req, res) => {
            try {
                        // pagination
                        const page = parseInt(req.query.page) || 1;
                        const limit = parseInt(req.query.limit) || 10;
                        const skip = (page - 1) * limit;

                        // find all orders belonging to the logged in user
                        const orders = await Order.find({ user: req.user.id })
                                    .populate('items.product', 'name price images') // fetch product details
                                    .skip(skip)
                                    .limit(limit)
                                    .sort({ createdAt: -1 }); // newest orders first

                        // count total orders for this user
                        const total = await Order.countDocuments({ user: req.user.id });

                        // if no orders found
                        if (total === 0) {
                                    return res.status(200).json({
                                                success: true,
                                                message: "You have no orders yet",
                                                data: []
                                    });
                        }

                        return res.status(200).json({
                                    success: true,
                                    data: orders,
                                    pagination: {
                                                total,
                                                page,
                                                limit,
                                                totalPages: Math.ceil(total / limit)
                                    }
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while fetching orders"
                        });
            }
};

// GET SINGLE ORDER BY ID
export const getSingleOrder = async (req, res) => {
            try {
                        const order = await Order.findById(req.params.id)
                                    .populate('items.product', 'name price images')
                                    .populate('user', 'name email'); // fetch user details

                        // check if order exists
                        if (!order) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Order not found"
                                    });
                        }

                        // make sure the order belongs to the logged in user
                        // a customer should not be able to see another customer's order
                        if (order.user._id.toString() !== req.user.id.toString()) {
                                    return res.status(403).json({
                                                success: false,
                                                message: "You are not authorized to view this order"
                                    });
                        }

                        return res.status(200).json({
                                    success: true,
                                    data: order
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while fetching order"
                        });
            }
};

// CANCEL A PENDING ORDER BY ID
export const cancelOrder = async (req, res) => {
            try {
                        const order = await Order.findById(req.params.id);

                        // check if order exists
                        if (!order) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Order not found"
                                    });
                        }

                        // make sure the order belongs to the logged in user
                        if (order.user.toString() !== req.user.id.toString()) {
                                    return res.status(403).json({
                                                success: false,
                                                message: "You are not authorized to cancel this order"
                                    });
                        }

                        // only pending orders can be cancelled
                        if (order.status !== 'pending') {
                                    return res.status(400).json({
                                                success: false,
                                                message: `Order cannot be cancelled because it is already ${order.status}`
                                    });
                        }

                        // cancel the order
                        order.status = 'cancelled';
                        await order.save();

                        return res.status(200).json({
                                    success: true,
                                    message: "Order cancelled successfully",
                                    data: order
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while cancelling order"
                        });
            }
};

//GET ALL ORDERS (ADMIN ONLY)
export const getAllOrders = async (req, res) => {
            try {
                        // pagination
                        const page = parseInt(req.query.page) || 1;
                        const limit = parseInt(req.query.limit) || 10;
                        const skip = (page - 1) * limit;

                        // filters
                        const filter = {};

                        // filter by status
                        if (req.query.status) {
                                    filter.status = req.query.status;
                        }

                        // filter by payment status
                        if (req.query.paymentStatus) {
                                    filter.paymentStatus = req.query.paymentStatus;
                        }

                        // fetch all orders
                        const orders = await Order.find(filter)
                                    .populate('user', 'name email')             // fetch user details
                                    .populate('items.product', 'name price images') // fetch product details
                                    .skip(skip)
                                    .limit(limit)
                                    .sort({ createdAt: -1 }); // newest orders first

                        // count total orders
                        const total = await Order.countDocuments(filter);

                        // if no orders found
                        if (total === 0) {
                                    return res.status(200).json({
                                                success: true,
                                                message: "No orders found",
                                                data: []
                                    });
                        }

                        return res.status(200).json({
                                    success: true,
                                    data: orders,
                                    pagination: {
                                                total,
                                                page,
                                                limit,
                                                totalPages: Math.ceil(total / limit)
                                    }
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while fetching orders"
                        });
            }
};

//TO UPDATE ORDER STATUS BY ID
export const updateOrderStatus = async (req, res) => {
            try {
                        const { status } = req.body;

                        // find the order
                        const order = await Order.findById(req.params.id);
                        if (!order) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Order not found"
                                    });
                        }

                        // prevent invalid status transitions
                        if (order.status === 'cancelled') {
                                    return res.status(400).json({
                                                success: false,
                                                message: "Cannot update a cancelled order"
                                    });
                        }

                        if (order.status === 'delivered') {
                                    return res.status(400).json({
                                                success: false,
                                                message: "Cannot update a delivered order"
                                    });
                        }

                        // update the status
                        order.status = status;

                        // if order is delivered automatically mark payment as paid
                        if (status === 'delivered') {
                                    order.paymentStatus = 'paid';
                        }

                        await order.save();

                        return res.status(200).json({
                                    success: true,
                                    message: `Order status updated to ${status} successfully`,
                                    data: order
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while updating order status"
                        });
            }
};
