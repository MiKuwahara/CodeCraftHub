/**
 * Application Entry Point
 * -----------------------
 * This file initializes and starts the Express server.
 * It loads environment variables, connects to the database,
 * registers routes, and starts listening for requests.
 */

// Load environment variables from .env file
require('dotenv').config();

// Import MongoDB connection helper
const connectDB = require('./config/db');

// Import server initialization function
// This sets up Express middleware like CORS and body parsing
const initServer = require('./config/server');

// Import user-related routes
const userRoutes = require('./routes/userRoutes');

// Import centralized error-handling middleware
const errorHandler = require('./utils/errorHandler');

// Initialize the Express application
const app = initServer();

// Connect to MongoDB database
// This should run before handling any requests
connectDB();

// Register user routes under the /api/users base path
// Example: POST /api/users/register
app.use('/api/users', userRoutes);

// Register error-handling middleware
// This must be added AFTER all routes
app.use(errorHandler);

// Define the port the server will run on
// Uses environment variable if available, otherwise defaults to 5000
const PORT = process.env.PORT || 5000;

// Start the server and listen for incoming requests
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
