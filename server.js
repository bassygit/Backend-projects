import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'
import authRoutes from './routes/authRoute.js';
import productRoutes from './routes/productRoute.js';
import cartRoutes from './routes/cartRoute.js';
import orderRoutes from './routes/orderRoute.js';
import ConnectDb from './config/db.js';

// import errorHandler from './middlewares/errorHandler.js';

dotenv.config()

const app = express();
const PORT = process.env.PORT || 2000;
ConnectDb();


app.use(express.json())
app.use(cors());
// app.use(errorHandler)

//Routes
app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);
app.use('/order', orderRoutes);


app.get('/', (req, res) => {
            res.json({ message: 'WELCOME TO BASSY CLOTHING' });

});

app.listen(PORT, () => {
            console.log(`server is running on PORT ${PORT}`)
});