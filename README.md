# Enhanced JWT Authenticator

A simple wrapper for Node.js JWT handling, providing specific methods for token generation, verification, and role-based access control.

## Installation

```bash
npm install enhanced-jwt-authenticator
```

## Features

-   **Token Generation**: Easy method to sign tokens.
-   **Token Verification**: Verify signatures and get payload.
-   **Role Verification**: Built-in logic to check roles.

## Usage

### Initialization

```javascript
const { EnhancedJWT } = require('enhanced-jwt-authenticator');

const auth = new EnhancedJWT({ 
    secret: 'your-super-secret-key',
    roleKey: 'role' // optional, defaults to 'role'
});
```

### 1. Generate Token

```javascript
const user = { id: 1, role: 'admin' };
// Generate a token valid for 1 hour
const token = auth.generateToken(user, '1h');
```

### 2. Verify Token

```javascript
try {
    const payload = auth.verifyToken(token);
    console.log('Valid token payload:', payload);
} catch (error) {
    console.error('Invalid token');
}
```

### 3. Verify Role

```javascript
try {
    const payload = auth.verifyToken(token); // Get payload first
    
    // Check if user has 'admin' role
    auth.verifyRole(payload, 'admin'); 
    console.log('Role valid');
} catch (error) {
    console.error('Role mismatch:', error.message);
}
```

## API Reference

### `generateToken(payload, expiresIn)`
-   Generates a signed JWT.
-   `expiresIn`: Defaults to `'1h'`.

### `verifyToken(token)`
-   Verifies the token signature and returns the decoded payload.

### `verifyRole(user, requiredRole)`
-   Checks if the `user` object has the required role(s).
-   Returns `true` on success, throws Error on failure.
