// const errorHandler = (err, req, res, next) => {
//             // log the error in terminal
//             console.error(err.stack);

//             // default error values
//             let statusCode = err.statusCode || 500;
//             let message = err.message || "Something went wrong";

//             // ---- MONGOOSE ERRORS ----

//             // invalid MongoDB ID — e.g castError like the one you just had
//             if (err.name === 'CastError') {
//                         statusCode = 400;
//                         message = `Invalid ${err.path}: ${err.value}`;
//             }

//             // duplicate field — e.g email already exists
//             if (err.code === 11000) {
//                         statusCode = 400;
//                         const field = Object.keys(err.keyValue)[0];
//                         message = `${field} already exists`;
//             }

//             // validation error — e.g required field missing
//             if (err.name === 'ValidationError') {
//                         statusCode = 400;
//                         message = Object.values(err.errors)
//                                     .map((val) => val.message)
//                                     .join(', ');
//             }

//             // ---- JWT ERRORS ----

//             // invalid token
//             if (err.name === 'JsonWebTokenError') {
//                         statusCode = 401;
//                         message = 'Invalid token, please login again';
//             }

//             // expired token
//             if (err.name === 'TokenExpiredError') {
//                         statusCode = 401;
//                         message = 'Token expired, please login again';
//             }

//             // send the error response
//             return res.status(statusCode).json({
//                         success: false,
//                         message,
//                         // only show full error details in development
//                         ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
//             });
// };

// export default errorHandler;