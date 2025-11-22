const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  loginUser, 
  googleLogin,
  googleCallback,
  getMe, 
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/google', googleLogin);
router.get('/google/callback', googleCallback);

// Protected routes
router.get('/me', protect, getMe);

module.exports = router;
