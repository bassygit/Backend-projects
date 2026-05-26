import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

//  checks if user is logged in
export const authMiddleware = async (req, res, next) => {
            try {
                        const authHeader = req.headers.authorization || req.headers.Authorization;

                        if (!authHeader || !authHeader.startsWith("Bearer ")) {
                                    return res.status(401).json({
                                                success: false,
                                                message: "No token provided",
                                    });
                        }

                        const token = authHeader.split(" ")[1];

                        const decoded = jwt.verify(token, process.env.JWT_SECRET);

                        const user = await User.findById(decoded.id).select("-password");

                        if (!user) {
                                    return res.status(401).json({
                                                success: false,
                                                message: "Unauthorized",
                                    });
                        }

                        req.user = user;
                        next();

            } catch (err) {
                        return res.status(401).json({
                                    success: false,
                                    message: "Invalid or expired token",
                        });
            }
};

// checks if user is a customer
export const customerOnly = (req, res, next) => {

            if (req.user && req.user.role === 'customer') {
                        next();
            } else {
                        res.status(403).json({
                                    success: false,
                                    message: 'Access denied, customers only'
                        });
            }
};

// checks if user is an admin
export const adminOnly = (req, res, next) => {
            if (req.user && req.user.role === 'admin') {
                        next();
            } else {
                        res.status(403).json({
                                    success: false,
                                    message: 'Access denied, admins only'
                        });
            }
};

export default authMiddleware;