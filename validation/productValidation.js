import Joi from 'joi';

export const createProductSchema = Joi.object({
            name: Joi.string()
                        .trim()
                        .required()
                        .messages({
                                    'string.empty': 'Product name is required',
                                    'any.required': 'Product name is required'
                        }),

            description: Joi.string()
                        .required()
                        .messages({
                                    'string.empty': 'Description is required',
                                    'any.required': 'Description is required'
                        }),

            price: Joi.number()
                        .min(0)
                        .required()
                        .messages({
                                    'number.min': 'Price cannot be negative',
                                    'any.required': 'Price is required'
                        }),

            category: Joi.string()
                        .valid('caps', 'shirts', 'jean jackets', 'denims', 'hoodies', 'shoes')
                        .required()
                        .messages({
                                    'any.only': 'Category must be one of: caps, shirts, jean jackets, denims, hoodies, shoes',
                                    'any.required': 'Category is required'
                        }),

            sizes: Joi.array()
                        .items(Joi.string().valid('S', 'M', 'L', 'XL', 'XXL'))
                        .messages({
                                    'any.only': 'Sizes must be one of: S, M, L, XL, XXL'
                        }),

            colors: Joi.array()
                        .items(Joi.string().valid('Black', 'White', 'Red', 'Blue', 'Brown'))
                        .messages({ 'any.only': 'Colors must be one of: Black, White, Red, Blue, Brown' }),

            stock: Joi.number()
                        .min(0)
                        .required()
                        .messages({
                                    'number.min': 'Stock cannot be negative',
                                    'any.required': 'Stock is required'
                        }),

            images: Joi.array()
                        .items(Joi.string())
                        .messages({
                                    'string.base': 'Each image must be a URL string'
                        }),
});

export const updateProductSchema = Joi.object({
            name: Joi.string()
                        .trim()
                        .messages({
                                    'string.empty': 'Product name cannot be empty',
                        }),

            description: Joi.string()
                        .messages({
                                    'string.empty': 'Description cannot be empty',
                        }),

            price: Joi.number()
                        .min(0)
                        .messages({
                                    'number.min': 'Price cannot be negative',
                        }),

            category: Joi.string()
                        .valid('caps', 'shirts', 'jean jackets', 'denims', 'hoodies', 'shoes')
                        .messages({
                                    'any.only': 'Category must be one of: caps, shirts, jean jackets, denims, hoodies, shoes',
                        }),

            sizes: Joi.array()
                        .items(Joi.string().valid('S', 'M', 'L', 'XL', 'XXL'))
                        .messages({
                                    'any.only': 'Sizes must be one of: S, M, L, XL, XXL'
                        }),

            colors: Joi.array()
                        .items(Joi.string().valid('Black', 'White', 'Red', 'Blue', 'Brown'))
                        .messages({
                                    'any.only': 'Colors must be one of: Black, White, Red, Blue, Brown'
                        }),

            stock: Joi.number()
                        .min(0)
                        .messages({
                                    'number.min': 'Stock cannot be negative',
                        }),

            images: Joi.array()
                        .items(Joi.string())
                        .messages({
                                    'string.base': 'Each image must be a URL string'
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