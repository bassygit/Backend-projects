import express from 'express';
import { placeOrder, getUserOrders, getSingleOrder, cancelOrder, getAllOrders, updateOrderStatus } from '../controllers/orderController.js';
import validate, { placeOrderSchema, updateOrderStatusSchema } from '../validation/orderValidation.js';
import authMiddleware, { customerOnly, adminOnly } from '../middlewares/authMiddleware.js';

const orderRoutes = express.Router();


orderRoutes.post('/placeorder', authMiddleware, customerOnly, validate(placeOrderSchema), placeOrder);
orderRoutes.get('/userorder', authMiddleware, customerOnly, getUserOrders);
orderRoutes.get('/singleorder/:id', authMiddleware, customerOnly, getSingleOrder);
orderRoutes.patch('/:id/cancel', authMiddleware, customerOnly, cancelOrder);
orderRoutes.get('/allorders', authMiddleware, adminOnly, getAllOrders);
orderRoutes.patch('/orders/:id/status', authMiddleware, adminOnly, validate(updateOrderStatusSchema), updateOrderStatus)



export default orderRoutes;

