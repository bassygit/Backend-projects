import Joi from 'joi';

export const placeOrderSchema = Joi.object({
            shippingAddress: Joi.object({
                        street: Joi.string().required().messages({
                                    'string.empty': 'Street is required',
                                    'any.required': 'Street is required'
                        }),
                        city: Joi.string().required().messages({
                                    'string.empty': 'City is required',
                                    'any.required': 'City is required'
                        }),
                        state: Joi.string().required().messages({
                                    'string.empty': 'State is required',
                                    'any.required': 'State is required'
                        }),
                        country: Joi.string().required().messages({
                                    'string.empty': 'Country is required',
                                    'any.required': 'Country is required'
                        }),
            }).required().messages({
                        'any.required': 'Shipping address is required'
            }),
});

export const updateOrderStatusSchema = Joi.object({
            status: Joi.string().valid('pending', 'processing', 'shipped', 'delivered', 'cancelled')
                        .required()
                        .messages({
                                    'any.only': 'Status must be one of: pending, processing, shipped, delivered, cancelled',
                                    'any.required': 'Status is required'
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