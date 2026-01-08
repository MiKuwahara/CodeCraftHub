/**
 * User Routes
 * -----------
 * This file defines all user-related API routes.
 * It maps HTTP endpoints to controller functions.
 */

const express = require('express'); // Import Express framework
const { registerUser, loginUser } = require('../controllers/userController'); // Import controller methods

// Create a new Express router instance
const router = express.Router();

/**
 * Register a new user
 * -------------------
 * Route: POST /api/users/register
 * Controller: registerUser
 */
router.post('/register', registerUser);

/**
 * Login an existing user
 * ---------------------
 * Route: POST /api/users/login
 * Controller: loginUser
 */
router.post('/login', loginUser);

// Export router to be used in app.js
module.exports = router;
