const { Tweet, User, Like } = require('../models');
const { Op } = require('sequelize');

// @desc    Create a tweet
// @route   POST /api/tweets
// @access  Private
const createTweet = async (req, res) => {
  const { content, media } = req.body;

  if (!content && !media) {
    return res.status(400).json({ message: 'Tweet content or media is required' });
  }

  try {
    const tweet = await Tweet.create({
      content,
      media,
      userId: req.user.id,
    });

    const fullTweet = await Tweet.findByPk(tweet.id, {
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'avatar'],
        },
      ],
    });

    const tweetJSON = fullTweet.toJSON();
    tweetJSON.likeCount = 0;
    tweetJSON.isLiked = false;

    res.status(201).json(tweetJSON);
  } catch (error) {
    console.error('Create tweet error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get timeline tweets
// @route   GET /api/tweets
// @access  Private
const getTimeline = async (req, res) => {
  try {
    const tweets = await Tweet.findAll({
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'avatar'],
        },
        {
          model: User,
          as: 'likedBy',
          attributes: ['id'],
          through: {
            attributes: []
          }
        }
      ],
      order: [['createdAt', 'DESC']],
    });

    const result = tweets.map(tweet => {
      const tweetJSON = tweet.toJSON();
      tweetJSON.likeCount = tweetJSON.likedBy ? tweetJSON.likedBy.length : 0;
      tweetJSON.isLiked = tweetJSON.likedBy ? tweetJSON.likedBy.some(user => user.id === req.user.id) : false;
      delete tweetJSON.likedBy;
      return tweetJSON;
    });

    res.json(result);
  } catch (error) {
    console.error('Get timeline error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user tweets
// @route   GET /api/tweets/user/:username
// @access  Private
const getUserTweets = async (req, res) => {
  try {
    const user = await User.findOne({ where: { username: req.params.username } });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const tweets = await Tweet.findAll({
      where: { userId: user.id },
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'avatar'],
        },
        {
          model: User,
          as: 'likedBy',
          attributes: ['id'],
          through: {
            attributes: []
          }
        }
      ],
      order: [['createdAt', 'DESC']],
    });

    const result = tweets.map(tweet => {
      const tweetJSON = tweet.toJSON();
      tweetJSON.likeCount = tweetJSON.likedBy ? tweetJSON.likedBy.length : 0;
      tweetJSON.isLiked = tweetJSON.likedBy ? tweetJSON.likedBy.some(u => u.id === req.user.id) : false;
      delete tweetJSON.likedBy;
      return tweetJSON;
    });

    res.json(result);
  } catch (error) {
    console.error('Get user tweets error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Like/Unlike a tweet
// @route   POST /api/tweets/:id/like
// @access  Private
const likeTweet = async (req, res) => {
  try {
    const tweet = await Tweet.findByPk(req.params.id);
    
    if (!tweet) {
      return res.status(404).json({ message: 'Tweet not found' });
    }

    const existingLike = await Like.findOne({
      where: {
        userId: req.user.id,
        tweetId: tweet.id
      }
    });

    if (existingLike) {
      await existingLike.destroy();
      return res.json({ message: 'Tweet unliked', isLiked: false });
    } else {
      await Like.create({
        userId: req.user.id,
        tweetId: tweet.id
      });
      return res.json({ message: 'Tweet liked', isLiked: true });
    }
  } catch (error) {
    console.error('Like tweet error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete a tweet
// @route   DELETE /api/tweets/:id
// @access  Private
const deleteTweet = async (req, res) => {
  try {
    const tweet = await Tweet.findByPk(req.params.id);
    
    if (!tweet) {
      return res.status(404).json({ message: 'Tweet not found' });
    }

    if (tweet.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this tweet' });
    }

    await tweet.destroy();
    res.json({ message: 'Tweet deleted successfully' });
  } catch (error) {
    console.error('Delete tweet error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createTweet,
  getTimeline,
  getUserTweets,
  likeTweet,
  deleteTweet,
};
