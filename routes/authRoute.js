import express from 'express';
import { registerUser, loginUser, getProfile, updateProfile, changePassword } from '../controllers/authController.js';
import validate, { registerSchema, loginSchema, updateProfileSchema, changePasswordSchema } from '../validation/authValidation.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const authRoutes = express.Router();

authRoutes.post('/register', validate(registerSchema), registerUser);
authRoutes.post('/login', validate(loginSchema), loginUser)
authRoutes.get('/me', authMiddleware, getProfile)
authRoutes.patch('/update', authMiddleware, validate(updateProfileSchema), updateProfile)
authRoutes.patch('/changepassword', authMiddleware, validate(changePasswordSchema), changePassword)

export default authRoutes;