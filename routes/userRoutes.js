const express = require('express');
const router = express.Router();
const { 
  followUser, 
  unfollowUser, 
  getUserProfile,
  getSuggestions,
  searchUsers
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/suggestions', protect, getSuggestions);
router.get('/search', protect, searchUsers);
router.get('/:username', protect, getUserProfile);
router.post('/:id/follow', protect, followUser);
router.delete('/:id/follow', protect, unfollowUser);

module.exports = router;
