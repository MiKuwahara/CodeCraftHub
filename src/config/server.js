/**
 * Server Initialization Module
 * ----------------------------
 * This file is responsible for creating and configuring
 * the Express application instance.
 * It sets up global middleware and returns the app.
 */

const express = require('express');       // Import Express framework
const cors = require('cors');             // Middleware to enable CORS
const bodyParser = require('body-parser'); // Middleware to parse request bodies

/**
 * Initializes and configures the Express server
 * @function initServer
 * @returns {Object} Express application instance
 */
const initServer = () => {
    // Create a new Express application
    const app = express();

    // Enable Cross-Origin Resource Sharing (CORS)
    // Allows the API to accept requests from other origins (e.g., frontend apps)
    app.use(cors());

    // Parse incoming JSON request bodies
    // Makes req.body available for POST/PUT requests
    app.use(bodyParser.json());

    // Return the configured Express app
    return app;
};

// Export the initialization function for use in app.js
module.exports = initServer;
