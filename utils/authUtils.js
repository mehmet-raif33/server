const jwt = require('jsonwebtoken');

// Check if JWT_SECRET is defined
if (!process.env.JWT_SECRET) {
  console.error('❌ FATAL ERROR: JWT_SECRET is not defined in .env file!');
  console.error('👉 Please create a .env file in the server directory with JWT_SECRET');
  process.exit(1);
}

// Generate a single JWT token
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '7d', // 7 days
  });
};

// Verify token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    console.error('Token verification error:', error.message);
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken,
};
