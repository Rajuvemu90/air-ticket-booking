
const express = require('express');
const connectToMongo = require('./config/db');
const cors = require('cors');
require('dotenv').config();

const APIRouter = require('./Routers/API.router');

const app = express();
const PORT = process.env.PORT || 5000;


// Middleware
app.use(express.json());
app.use(cors());


// Health check route
app.get('/', (req, res) => {
    res.status(200).send('Welcome To Air Ticket Booking System');
});


// API routes
app.use('/api', APIRouter);


// Start server after successful database connection
const startServer = async () => {
    try {
        await connectToMongo();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Error while connecting to MongoDB:', error.message);
        process.exit(1);
    }
};


startServer();

