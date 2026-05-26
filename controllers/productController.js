import Product from '../models/productModel.js';


// GET ALL PRODUCTS 
export const getAllProducts = async (req, res) => {
            try {
                        // APPLYING PAGINATION 
                        const page = parseInt(req.query.page) || 1;
                        const limit = parseInt(req.query.limit) || 10;
                        const skip = (page - 1) * limit;

                        // APPLYING FILTERS
                        const filter = {};

                        // filter by category
                        if (req.query.category) {
                                    filter.category = req.query.category;
                        }

                        // filter by size
                        if (req.query.size) {
                                    filter.sizes = req.query.size;
                        }

                        // filter by color
                        if (req.query.color) {
                                    filter.colors = req.query.color;
                        }

                        // filter by price range
                        if (req.query.minPrice || req.query.maxPrice) {
                                    filter.price = {};
                                    if (req.query.minPrice) filter.price.$gte = parseInt(req.query.minPrice); // greater than or equal
                                    if (req.query.maxPrice) filter.price.$lte = parseInt(req.query.maxPrice); // less than or equal
                        }

                        // filter by stock (only show products that are available on my site)
                        if (req.query.inStock) {
                                    filter.stock = { $gt: 0 };
                        }


                        const products = await Product.find(filter)
                                    .skip(skip)
                                    .limit(limit)
                                    .sort({ createdAt: -1 });


                        const total = await Product.countDocuments(filter);

                        return res.status(200).json({
                                    success: true,
                                    data: products,
                                    pagination: {
                                                total,
                                                page,
                                                limit,
                                                totalPages: Math.ceil(total / limit)
                                    }
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while fetching products"
                        });
            }
};


// GET PRODUCT BY ID (A SINGLE PRODUCT)
export const getSingleProduct = async (req, res) => {
            try {
                        const product = await Product.findById(req.params.id);


                        if (!product) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Product not found"
                                    });
                        }

                        return res.status(200).json({
                                    success: true,
                                    data: product
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while fetching product"
                        });
            }
};


// CREATE A PRODUCT BY ADMIN
export const createProduct = async (req, res) => {
            try {
                        const {
                                    name,
                                    description,
                                    price,
                                    category,
                                    sizes,
                                    colors,
                                    stock,
                                    images
                        } = req.body;

                        // creating  product
                        const product = await Product.create({
                                    name,
                                    description,
                                    price,
                                    category,
                                    sizes,
                                    colors,
                                    stock,
                                    images,
                                    createdBy: req.user.id
                        });

                        return res.status(201).json({
                                    success: true,
                                    message: "Product created successfully",
                                    data: product
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while creating product"
                        });
            }
};

// UPDATE A PRODUCT
export const updateProduct = async (req, res) => {
            try {

                        const product = await Product.findById(req.params.id);
                        if (!product) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Product not found"
                                    });
                        }


                        const updatedProduct = await Product.findByIdAndUpdate(
                                    req.params.id,
                                    { $set: req.body },
                                    { new: true, runValidators: true }
                        );

                        return res.status(200).json({
                                    success: true,
                                    message: "Product updated successfully",
                                    data: updatedProduct
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while updating product"
                        });
            }
};

// DELETE A PRODUCT
export const deleteProduct = async (req, res) => {
            try {
                        // check if product exists first
                        const product = await Product.findById(req.params.id);
                        if (!product) {
                                    return res.status(404).json({
                                                success: false,
                                                message: "Product not found"
                                    });
                        }

                        // delete the product
                        await Product.findByIdAndDelete(req.params.id);

                        return res.status(200).json({
                                    success: true,
                                    message: "Product deleted successfully"
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while deleting product"
                        });
            }
};

// GET PRODUCT BY CATEGORY :cat
export const getProductsByCategory = async (req, res) => {
            try {
                        // get category from URL
                        const { cat } = req.params;

                        // check if category is valid
                        const validCategories = ['caps', 'shirts', 'jean jackets', 'denims', 'hoodies', 'shoes'];

                        if (!validCategories.includes(cat)) {
                                    return res.status(400).json({
                                                success: false,
                                                message: `Invalid category. Must be one of: ${validCategories.join(', ')}`
                                    });
                        }

                        // pagination
                        const page = parseInt(req.query.page) || 1;
                        const limit = parseInt(req.query.limit) || 10;
                        const skip = (page - 1) * limit;

                        // fetch products by category
                        const products = await Product.find({ category: cat })
                                    .skip(skip)
                                    .limit(limit)
                                    .sort({ createdAt: -1 });

                        // count total products in this category
                        const total = await Product.countDocuments({ category: cat });

                        // check if category has any products
                        if (total === 0) {
                                    return res.status(404).json({
                                                success: false,
                                                message: `No products found in category: ${cat}`
                                    });
                        }

                        return res.status(200).json({
                                    success: true,
                                    category: cat,
                                    data: products,
                                    pagination: {
                                                total,
                                                page,
                                                limit,
                                                totalPages: Math.ceil(total / limit)
                                    }
                        });

            } catch (error) {
                        console.log(error);
                        return res.status(500).json({
                                    success: false,
                                    message: "Error occurred while fetching products by category"
                        });
            }
};