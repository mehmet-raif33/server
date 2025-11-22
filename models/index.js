const User = require('./User');
const Tweet = require('./Tweet');
const Like = require('./Like');
const Follow = require('./Follow');

// User - Tweet Associations
User.hasMany(Tweet, { foreignKey: 'userId', as: 'tweets' });
Tweet.belongsTo(User, { foreignKey: 'userId', as: 'author' });

// Retweets and Replies
Tweet.hasMany(Tweet, { foreignKey: 'parentId', as: 'replies' });
Tweet.belongsTo(Tweet, { foreignKey: 'parentId', as: 'parent' });

// Likes
User.belongsToMany(Tweet, { through: Like, as: 'likedTweets', foreignKey: 'userId' });
Tweet.belongsToMany(User, { through: Like, as: 'likedBy', foreignKey: 'tweetId' });
// Also useful to have direct access to Like model for counts sometimes
Like.belongsTo(User, { foreignKey: 'userId' });
Like.belongsTo(Tweet, { foreignKey: 'tweetId' });
User.hasMany(Like, { foreignKey: 'userId' });
Tweet.hasMany(Like, { foreignKey: 'tweetId' });

// Follows
User.belongsToMany(User, { through: Follow, as: 'followers', foreignKey: 'followingId', otherKey: 'followerId' });
User.belongsToMany(User, { through: Follow, as: 'following', foreignKey: 'followerId', otherKey: 'followingId' });

module.exports = {
  User,
  Tweet,
  Like,
  Follow,
};

