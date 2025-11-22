const express = require('express');
const router = express.Router();
const { 
  createTweet, 
  getTimeline, 
  getUserTweets,
  likeTweet,
  deleteTweet 
} = require('../controllers/tweetController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createTweet);
router.get('/', protect, getTimeline);
router.get('/user/:username', protect, getUserTweets);
router.post('/:id/like', protect, likeTweet);
router.delete('/:id', protect, deleteTweet);

module.exports = router;
