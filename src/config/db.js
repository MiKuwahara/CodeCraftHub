/**
 * MongoDB database connection helper
 * ---------------------------------
 * This file is responsible for establishing a connection
 * between the application and the MongoDB database using Mongoose.
 */

const mongoose = require('mongoose');

/**
 * Connects the application to MongoDB
 * @async
 * @function connectDB
 * @returns {Promise<void>}
 */
const connectDB = async () => {
    try {
        // Ensure MongoDB URI exists before attempting connection
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is not defined in environment variables');
        }

        // Connect to MongoDB using Mongoose
        await mongoose.connect(process.env.MONGO_URI, {
            // These options ensure compatibility and stable connections
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        // Log successful connection
        console.log('MongoDB connected successfully.');

    } catch (error) {
        // Log the full error for debugging
        console.error('MongoDB connection failed:', error.message);

        // Exit the process with failure code
        // This prevents the app from running in a broken state
        process.exit(1);
    }
};

// Export the function so it can be used in app.js
module.exports = connectDB;
