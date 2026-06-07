import express from 'express';
import { addToCart, clearCart, getCart, removeCartItem, updateCartItem } from '../controllers/cartController.js';
import validate, { addToCartSchema, updateCartSchema } from '../validation/cartValidation.js';
import authMiddleware, { customerOnly } from '../middlewares/authMiddleware.js';

const cartRoutes = express.Router();


cartRoutes.get('/currentCart', authMiddleware, customerOnly, getCart);
cartRoutes.post('/add', authMiddleware, customerOnly, validate(addToCartSchema), addToCart);
cartRoutes.patch('/update/:itemId', authMiddleware, customerOnly, validate(updateCartSchema), updateCartItem);
cartRoutes.delete('/remove/:itemId', authMiddleware, customerOnly, removeCartItem);
cartRoutes.delete('/delete', authMiddleware, customerOnly, clearCart);

export default cartRoutes;


// Method:   DELETE
// URL:      http://localhost:5000/api/cart/remove/64f1a2b3c4d5e6f7a8b9c0d1
// Headers:  Authorization: Bearer <customer token>
// Body:     none — no body needed


// Method:   DELETE
// URL:      http://localhost:5000/api/cart/clear
// Headers:  Authorization: Bearer <customer token>
// Body:     none — no body needed