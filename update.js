//UPDATED SCHEMA FOR KNOWING MOST VIWED PRODUCTS
// const productSchema = new mongoose.Schema({
//     name: String,
//     price: Number,
//     views: { type: Number, default: 0 } // 👈 Add this field with a starting value of 0
// });

//instead of using Product.findById(), we use Product.findByIdAndUpdate(). This finds the product and boosts the counter at the exact same time.Here is the upgraded code:javascriptexport const getSingleProduct = async (req, res) => {
//     try {
//         // Find the product AND increase the views count by 1
//         const product = await Product.findByIdAndUpdate(
//             req.params.id,
//             { $inc: { views: 1 } }, // 👈 $inc stands for "increment". This adds 1 to the current views number.
//             { new: true }           // 👈 Returns the updated product containing the new view count.
//         );

//         // If the ID doesn't match any product
//         if (!product) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Product not found"
//             });
//         }

//         // Return the product data to the frontend
//         return res.status(200).json({
//             success: true,
//             data: product
//         });

//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             success: false,
//             message: "Error occurred while fetching product"
//         });
//     }
// };