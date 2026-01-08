/**
 * User Controller
 * ---------------
 * This file contains controller functions responsible for
 * handling user registration and login logic.
 */

const User = require('../models/userModel'); // Import User model
const bcrypt = require('bcrypt');            // Library for hashing and comparing passwords
const jwt = require('jsonwebtoken');         // Library for generating JSON Web Tokens (JWT)

/**
 * Register a new user
 * -------------------
 * Handles user signup by hashing the password and saving
 * the user record to the database.
 *
 * Route: POST /api/users/register
 */
exports.registerUser = async (req, res) => {
    // Extract user data from request body
    const { username, email, password } = req.body;

    try {
        // Hash the user's password before saving
        // Salt rounds = 10 (good balance between security and performance)
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new User instance with hashed password
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        // Save the new user to the database
        await newUser.save();

        // Send success response
        res.status(201).json({ message: 'User registered successfully.' });

    } catch (error) {
        // Handle any unexpected errors during registration
        res.status(500).json({ error: 'Registration failed.' });
    }
};

/**
 * Login an existing user
 * ---------------------
 * Verifies user credentials and returns a JWT token if valid.
 *
 * Route: POST /api/users/login
 */
exports.loginUser = async (req, res) => {
    // Extract login credentials from request body
    const { email, password } = req.body;

    try {
        // Find user by email
        const user = await User.findOne({ email });

        // If user does not exist, return error
        if (!user) {
            return res.status(404).json({ error: 'User not found.' });
        }

        // Compare provided password with stored hashed password
        const isMatch = await bcrypt.compare(password, user.password);

        // If passwords do not match, return error
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials.' });
        }

        // Generate JWT token with user ID as payload
        const token = jwt.sign(
            { id: user._id },                         // Token payload
            process.env.JWT_SECRET || 'secret',       // Secret key (fallback included)
            { expiresIn: '1h' }                       // Token expiration time
        );

        // Send token to client
        res.status(200).json({ token });

    } catch (error) {
        // Handle any unexpected errors during login
        res.status(500).json({ error: 'Login failed.' });
    }
};
