/**
 * Authentication Middleware
 * -------------------------
 * This middleware protects routes by verifying a JSON Web Token (JWT).
 * If the token is valid, the request is allowed to proceed.
 * Otherwise, an error response is returned.
 */

const jwt = require('jsonwebtoken'); // Library for verifying JWT tokens

/**
 * authMiddleware
 * --------------
 * Checks for a valid JWT in the Authorization header.
 *
 * Expected header format:
 * Authorization: Bearer <token>
 *
 * If valid:
 * - Attaches decoded token data to req.user
 * - Calls next() to proceed to the protected route
 *
 * If invalid or missing:
 * - Returns an appropriate HTTP error response
 */
const authMiddleware = (req, res, next) => {
    // Extract the Authorization header
    // Example: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    const token = req.header('Authorization')?.split(' ')[1];

    // If no token is provided, deny access
    if (!token) {
        return res.status(401).json({ error: 'Access denied.' });
    }

    try {
        // Verify the token using the secret key
        // If valid, jwt.verify returns the decoded payload
        const verified = jwt.verify(token, process.env.JWT_SECRET);

        // Attach decoded token payload to request object
        // This allows access to user data in protected routes
        req.user = verified;

        // Proceed to the next middleware or route handler
        next();

    } catch (error) {
        // If token verification fails, return an error
        res.status(400).json({ error: 'Invalid token.' });
    }
};

// Export middleware for use in routes
module.exports = authMiddleware;
