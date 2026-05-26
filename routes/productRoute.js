import express from 'express';

import { getAllProducts, getSingleProduct, createProduct, updateProduct, getProductsByCategory, deleteProduct } from '../controllers/productController.js';
import validate, { createProductSchema, updateProductSchema } from '../validation/productValidation.js';
import authMiddleware, { adminOnly } from '../middlewares/authMiddleware.js';

const productRoutes = express.Router();

productRoutes.get('/allproducts', getAllProducts);
productRoutes.get('/:id', getSingleProduct);
productRoutes.post('/create', authMiddleware, adminOnly, validate(createProductSchema), createProduct);
productRoutes.patch('/update/:id', authMiddleware, adminOnly, validate(updateProductSchema), updateProduct);
productRoutes.delete('/delete/:id', authMiddleware, adminOnly, deleteProduct);
productRoutes.get('/category/:cat', getProductsByCategory);

export default productRoutes;