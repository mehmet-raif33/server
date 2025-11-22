const { User, Follow, Tweet } = require('../models');
const { sequelize } = require('../config/db');

// @desc    Get user profile
// @route   GET /api/users/:username
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findOne({ 
      where: { username: req.params.username },
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if current user is following this user
    const isFollowing = await Follow.findOne({
      where: {
        followerId: req.user.id,
        followingId: user.id
      }
    });

    // Get follower count
    const followerCount = await Follow.count({
      where: { followingId: user.id }
    });

    // Get following count
    const followingCount = await Follow.count({
      where: { followerId: user.id }
    });

    // Get tweet count
    const tweetCount = await Tweet.count({
      where: { userId: user.id }
    });

    const userJSON = user.toJSON();
    userJSON.isFollowing = !!isFollowing;
    userJSON.followerCount = followerCount;
    userJSON.followingCount = followingCount;
    userJSON.tweetCount = tweetCount;

    res.json(userJSON);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Follow a user
// @route   POST /api/users/:id/follow
// @access  Private
const followUser = async (req, res) => {
  if (req.user.id === parseInt(req.params.id)) {
    return res.status(400).json({ message: 'Cannot follow yourself' });
  }

  try {
    const userToFollow = await User.findByPk(req.params.id);
    
    if (!userToFollow) {
      return res.status(404).json({ message: 'User not found' });
    }

    const existingFollow = await Follow.findOne({
      where: {
        followerId: req.user.id,
        followingId: userToFollow.id
      }
    });

    if (existingFollow) {
      return res.status(400).json({ message: 'Already following this user' });
    }

    await Follow.create({
      followerId: req.user.id,
      followingId: userToFollow.id
    });

    res.json({ 
      message: `You are now following ${userToFollow.username}`,
      isFollowing: true 
    });
  } catch (error) {
    console.error('Follow user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Unfollow a user
// @route   DELETE /api/users/:id/follow
// @access  Private
const unfollowUser = async (req, res) => {
  try {
    const existingFollow = await Follow.findOne({
      where: {
        followerId: req.user.id,
        followingId: req.params.id
      }
    });

    if (!existingFollow) {
      return res.status(400).json({ message: 'Not following this user' });
    }

    await existingFollow.destroy();

    res.json({ 
      message: 'Unfollowed successfully',
      isFollowing: false 
    });
  } catch (error) {
    console.error('Unfollow user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get suggested users to follow
// @route   GET /api/users/suggestions
// @access  Private
const getSuggestions = async (req, res) => {
  try {
    // Get users that current user is not following
    const followingIds = await Follow.findAll({
      where: { followerId: req.user.id },
      attributes: ['followingId']
    });

    const followingIdArray = followingIds.map(f => f.followingId);
    followingIdArray.push(req.user.id); // Exclude self

    const suggestions = await User.findAll({
      where: {
        id: {
          [sequelize.Sequelize.Op.notIn]: followingIdArray
        }
      },
      attributes: ['id', 'username', 'avatar', 'bio'],
      limit: 5,
      order: sequelize.random()
    });

    res.json(suggestions);
  } catch (error) {
    console.error('Get suggestions error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Search users
// @route   GET /api/users/search?q=searchTerm
// @access  Private
const searchUsers = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const users = await User.findAll({
      where: {
        [sequelize.Sequelize.Op.or]: [
          { username: { [sequelize.Sequelize.Op.like]: `%${q}%` } },
          { bio: { [sequelize.Sequelize.Op.like]: `%${q}%` } }
        ]
      },
      attributes: ['id', 'username', 'avatar', 'bio'],
      limit: 10
    });

    res.json(users);
  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getUserProfile,
  followUser,
  unfollowUser,
  getSuggestions,
  searchUsers,
};
