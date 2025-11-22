const { Sequelize } = require('sequelize');
require('dotenv').config();

// MySQL Database Configuration
const sequelize = new Sequelize(
  process.env.DB_NAME || 'getbestvideo',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    port: process.env.DB_PORT || 3306,
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL Database connected successfully.');
    console.log(`📍 Database: ${process.env.DB_NAME || 'getbestvideo'}`);
  } catch (error) {
    console.error('❌ Unable to connect to MySQL database:', error.message);
    console.error('\n💡 .env dosyasında şunları kontrol et:');
    console.error('   - DB_NAME');
    console.error('   - DB_USER');
    console.error('   - DB_PASSWORD');
    console.error('   - DB_HOST');
    console.error('   - DB_PORT\n');
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };

