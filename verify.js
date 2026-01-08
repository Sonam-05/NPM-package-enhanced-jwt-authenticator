const { EnhancedJWT } = require('./src/index');

const secret = 'super-secret-key';
const authenticator = new EnhancedJWT({ secret });

console.log('--- Starting Verification ---');

try {
    const payload = { userId: 123, role: 'admin' };

    // 1. Generate Token
    const token = authenticator.generateToken(payload);
    console.log('✅ Token generated successfully');

    // 2. Verify Token
    const decoded = authenticator.verifyToken(token);
    console.log('✅ Token verification successful:', decoded.userId === 123);

    // 3. Verify Role
    authenticator.verifyRole(decoded, 'admin');
    console.log('✅ Role verification successful (admin)');

    // 4. Verify Multi Role
    authenticator.verifyRole(decoded, ['user', 'admin']);
    console.log('✅ Multi-role verification successful');

    // 5. Verify Incorrect Role
    try {
        authenticator.verifyRole(decoded, 'user');
        console.error('❌ Role verification failed to throw error');
    } catch (e) {
        console.log('✅ Role verification correctly failed:', e.message);
    }

} catch (error) {
    console.error('❌ Verification failed:', error);
    process.exit(1);
}

console.log('--- Verification Completed ---');
