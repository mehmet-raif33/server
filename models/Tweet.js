const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Tweet = sequelize.define('Tweet', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  content: {
    type: DataTypes.TEXT, // Max 280 chars usually, but TEXT allows more
    allowNull: true, // Can be null if it's just a retweet with no comment? Or media only
  },
  media: {
    type: DataTypes.STRING, // URL to image/video
    allowNull: true,
  },
  type: {
    type: DataTypes.ENUM('tweet', 'retweet', 'reply'),
    defaultValue: 'tweet',
  },
}, {
  timestamps: true,
});

module.exports = Tweet;

