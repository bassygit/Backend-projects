import Joi from 'joi';

// Register Schema
export const registerSchema = Joi.object({
            name: Joi.string().min(2).max(30).trim().required().messages({
                        'string.empty': 'Name is required',
                        'any.required': 'Name is required'
            }),

            email: Joi.string().trim().email().lowercase().required().messages({
                        'string.email': 'Please provide a valid email',
                        'string.empty': 'Email is required',
                        'any.required': 'Email is required'
            }),

            password: Joi.string().trim().min(6).required().messages({
                        'string.min': 'Password must be at least 6 characters',
                        'string.empty': 'Password is required',
                        'any.required': 'Password is required'
            }),
            address: Joi.object({
                        street: Joi.string().trim().required().messages({
                                    'string.empty': 'Street cannot be empty',
                                    'any.required': 'street is required'
                        }),
                        city: Joi.string().trim().required().messages({
                                    'string.empty': 'City cannot be empty',
                                    'any.required': 'city is required'
                        }),
                        state: Joi.string().trim().required().messages({
                                    'string.empty': 'State cannot be empty',
                                    'any.required': 'state is required'
                        }),
                        country: Joi.string().trim().required().messages({
                                    'string.empty': 'Country cannot be empty',
                                    'any.required': 'Country is required'
                        })
            })
});

// Login Schema
export const loginSchema = Joi.object({
            email: Joi.string().email().lowercase().trim().required().messages({
                        'string.email': 'Please provide a valid email',
                        'string.empty': 'Email is required',
                        'any.required': 'Email is required'
            }),

            password: Joi.string().trim().required()
                        .messages({
                                    'string.empty': 'Password is required',
                                    'any.required': 'Password is required'
                        }),

});


// Validation schema for updating the profile 
export const updateProfileSchema = Joi.object({
            name: Joi.string().min(2).max(30).trim().required().messages({
                        'string.empty': 'Name is required',
                        'any.required': 'Name is required'
            }),
            address: Joi.object({
                        street: Joi.string().min(2).max(500).trim().required().messages({
                                    'string.empty': 'Street cannot be empty',
                                    'any.required': 'street is required'
                        }),
                        city: Joi.string().min(2).max(500).trim().required().messages({
                                    'string.empty': 'City cannot be empty',
                                    'any.required': 'city is required'
                        }),
                        state: Joi.string().min(2).max(500).trim().required().messages({
                                    'string.empty': 'State cannot be empty',
                                    'any.required': 'state is required'
                        }),
                        country: Joi.string().min(2).max(500).trim().required().messages({
                                    'string.empty': 'Country cannot be empty',
                                    'any.required': 'Country is required'
                        })
            })

});

//Validation schema for changing passowrd
export const changePasswordSchema = Joi.object({
            currentPassword: Joi.string().trim().required().messages({
                        'string.empty': 'Current password is required',
                        'any.required': 'Current password is required'
            }),
            newPassword: Joi.string().trim().min(6).required().messages({
                        'string.min': 'New password must be at least 6 characters long',
                        'string.empty': 'New password is required',
                        'any.required': 'New password is required'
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