const jwt = require('jsonwebtoken');

class EnhancedJWT {
    constructor(options) {
        if (!options.secret) {
            throw new Error('Secret key is required');
        }
        this.secret = options.secret;
        this.roleKey = options.roleKey || 'role';
    }

    /**
     * Generates a JWT token
     * @param {object} payload - Data to be included in the token
     * @param {string|number} [expiresIn='1h'] - Token expiration time
     * @returns {string} Signed JWT token
     */
    generateToken(payload, expiresIn = '1h') {
        const options = {
            expiresIn: expiresIn,
        };
        return jwt.sign(payload, this.secret, options);
    }

    /**
     * Verifies the token and returns the decoded payload
     * @param {string} token - The JWT token string
     * @returns {object} Decoded token payload
     * @throws Error if token is invalid or expired
     */
    verifyToken(token) {
        return jwt.verify(token, this.secret);
    }

    /**
     * Verifies if the user has the required role
     * @param {object} user - The decoded user payload
     * @param {string|string[]} requiredRole - Role or array of roles to check against
     * @returns {boolean} true if role matches
     * @throws Error if role mismatch
     */
    verifyRole(user, requiredRole) {
        const userRole = user[this.roleKey];

        if (!userRole) {
            throw new Error(`Role key '${this.roleKey}' not found in token payload`);
        }

        if (Array.isArray(requiredRole)) {
            if (!requiredRole.includes(userRole)) {
                throw new Error(`User role '${userRole}' does not match any required roles: ${requiredRole.join(', ')}`);
            }
        } else {
            if (userRole !== requiredRole) {
                throw new Error(`User role '${userRole}' does not match required role: ${requiredRole}`);
            }
        }
        return true;
    }
}

module.exports = { EnhancedJWT };
