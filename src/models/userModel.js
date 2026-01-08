/**
 * User Model
 * ----------
 * Defines the schema and model for users in the database.
 * This file controls how user data is stored in MongoDB.
 */

const mongoose = require('mongoose');

/**
 * User Schema
 * Defines the structure of the User collection.
 */
const userSchema = new mongoose.Schema({
    // Unique username chosen by the user
    username: {
        type: String,      // Data type is string
        required: true,    // Username must be provided
        unique: true       // Prevent duplicate usernames
    },

    // User's email address
    email: {
        type: String,      // Data type is string
        required: true,    // Email must be provided
        unique: true       // Prevent duplicate email addresses
    },

    // User password 
    password: {
        type: String,      // Data type is string
        required: true     // Password must be provided
    },

    // Role for access control within the platform
    role: {
        type: String,                              // Data type is string
        enum: ['student', 'instructor', 'admin'], // Allowed roles
        default: 'student'                         // Default role
    },

    // Timestamp when the user was created
    createdAt: {
        type: Date,         // Data type is date
        default: Date.now   // Automatically set on creation
    }
});

/**
 * Create the User model from the schema
 * This allows interaction with the 'users' collection in MongoDB.
 */
const User = mongoose.model('User', userSchema);

// Export the model for use in controllers and services
module.exports = User;
