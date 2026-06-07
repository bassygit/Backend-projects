import Joi from 'joi';

export const addToCartSchema = Joi.object({
            productId: Joi.string().required().messages({
                        'string.empty': 'Product ID is required',
                        'any.required': 'Product ID is required'
            }),

            quantity: Joi.number().min(1).default(1).messages({
                        'number.min': 'Quantity must be at least 1',
            }),
});

export const updateCartSchema = Joi.object({
            quantity: Joi.number().min(1).required().messages({
                        'number.min': 'Quantity must be at least 1',
                        'any.required': 'Quantity is required'
            }),
});

const validate = (schema) => (req, res, next) => {
            const { error } = schema.validate(req.body, { abortEarly: false });
            if (error) {
                        return res.status(400).json({
                                    success: false,
                                    message: error.details.map(e => e.message)
                        });
            }
            next();
};

export default validate;