import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import dealsRoutes from './routes/deals.route.js';


// Load environment variables from .env file
dotenv.config();

//create express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/deals', dealsRoutes);

// // Connect to MongoDB
mongoose.connect(process.env.MONGO)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error(error);
    });

//start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


