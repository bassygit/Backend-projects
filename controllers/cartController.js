import Cart from '../models/cartModel.js';
import Product from '../models/productModel.js';

// GET LOGGED IN USER CART
export const getCart = async (req, res) => {
            try {
                        // this will find cart belonging to the logged in user
                        const cart = await Cart.findOne({ user: req.user.id })
                                    .populate('items.product', 'name price images stock');

                        // conditions if no cart exists yet return empty cart
                        if (!cart) {
                                    return res.status(200).json({
                                                success: true,
                                                message: "Cart is empty",
                                                data: {
                                                            items: [],
                                                            totalAmount: 0
                                                }
                                    });
                        }

                        return res.status(200).json({
                                    success: true,
                                    data: cart
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while fetching cart"
                        });
            }
};


// ADD PRODUCT TO CART
export const addToCart = async (req, res) => {
            try {
                        const { productId, quantity } = req.body;

                        // check if product exists
                        const product = await Product.findById(productId);

                        if (!product) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Product not found"
                                    });
                        }

                        //check if product is out of stock
                        if (product.stock === 0) {
                                    return res.status(400).json({
                                                success: false,
                                                message: 'Product is out of stock'
                                    })
                        }

                        // This checks if product is in stock 
                        if (product.stock < quantity) {
                                    return res.status(400).json({
                                                success: false,
                                                message: `Only ${product.stock} items left in stock`
                                    });
                        }

                        // This will find the logged in user's cart or create one if it doesn't exist
                        let cart = await Cart.findOne({ user: req.user.id });

                        if (!cart) {
                                    cart = new Cart({
                                                user: req.user.id,
                                                items: [],
                                                totalAmount: 0
                                    });
                        }

                        // check if product is already in the cart
                        const existingItem = cart.items.find(
                                    (item) => item.product.toString() === productId
                        );

                        if (existingItem) {

                                    //product already in cart — just increase the quantity
                                    existingItem.quantity += quantity;
                        } else {
                                    //product not in cart — add it as a new item
                                    cart.items.push({
                                                product: productId,
                                                name: product.name,
                                                price: product.price,
                                                image: product.images[0],
                                                quantity
                                    });
                        }

                        // This recalculates the total amount
                        cart.totalAmount = cart.items.reduce(
                                    (total, item) => total + item.price * item.quantity, 0
                        );

                        // This save it to the cart
                        await cart.save();

                        return res.status(200).json({
                                    success: true,
                                    message: "Product added to cart successfully",
                                    data: cart
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while adding product to cart"
                        });
            }
};

//UPDATE A CART
export const updateCartItem = async (req, res) => {
            try {
                        const { itemId } = req.params;
                        const { quantity } = req.body;

                        // this will find the logged in user's cart
                        const cart = await Cart.findOne({ user: req.user.id });
                        if (!cart) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Cart not found"
                                    });
                        }

                        // this will find the item inside the cart
                        const item = cart.items.id(itemId);
                        if (!item) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Item not found in cart"
                                    });
                        }

                        //it will check if product has enough stock
                        const product = await Product.findById(item.product);
                        if (product.stock < quantity) {
                                    return res.status(400).json({
                                                success: false,
                                                message: `Only ${product.stock} items left in stock`
                                    });
                        }

                        // it will update the quantity
                        item.quantity = quantity;

                        // this will recalculate the  total amount
                        cart.totalAmount = cart.items.reduce(
                                    (total, item) => total + item.price * item.quantity, 0
                        );

                        //this will save the cart
                        await cart.save();

                        return res.status(200).json({
                                    success: true,
                                    message: "Cart updated successfully",
                                    data: cart
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while updating cart"
                        });
            }
};

// DELETE OR CLEAR ONE ITEM FROM THE CART
export const removeCartItem = async (req, res) => {
            try {
                        const { itemId } = req.params;

                        // This finds the logged in user's cart
                        const cart = await Cart.findOne({ user: req.user.id });
                        if (!cart) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Cart not found"
                                    });
                        }

                        //This checks if item exists in cart
                        const item = cart.items.id(itemId);
                        if (!item) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Item not found in cart"
                                    });
                        }

                        // This removes the item from the cart
                        item.deleteOne();

                        // This will recalculate the  total amount after removing item
                        cart.totalAmount = cart.items.reduce(
                                    (total, item) => total + item.price * item.quantity, 0
                        );

                        // this save the cart
                        await cart.save();

                        return res.status(200).json({
                                    success: true,
                                    message: "Item removed from cart successfully",
                                    data: cart
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while removing item from cart"
                        });
            }
};

// DELETE CART ENTIRELY
export const clearCart = async (req, res) => {
            try {
                        // To find the logged in user's cart
                        const cart = await Cart.findOne({ user: req.user.id });
                        if (!cart) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Cart not found"
                                    });
                        }

                        //this will empty the items array and reset total amount
                        cart.items = [];
                        cart.totalAmount = 0;

                        // save the cart
                        await cart.save();

                        return res.status(200).json({
                                    success: true,
                                    message: "Cart cleared successfully",
                                    data: {
                                                items: [],
                                                totalAmount: 0
                                    }
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while clearing cart"
                        });
            }
};