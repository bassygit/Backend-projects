import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoute.js';
import ConnectDb from './config/db.js';
import productRoutes from './routes/productRoute.js';

dotenv.config()

const app = express();

const PORT = process.env.PORT || 2000;

ConnectDb();


//middleware that is responsible for making what we pass in req.body is in json 
app.use(express.json())

//Routes
app.use('/auth', authRoutes);
app.use('/products', productRoutes);





app.get('/', (req, res) => {
            res.json({ message: 'WELCOME TO BASSY CLOTHING' });

});

app.listen(PORT, () => {
            console.log(`server is running on PORT ${PORT}`)
});