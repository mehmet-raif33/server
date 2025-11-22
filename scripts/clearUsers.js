/**
 * Clear All Users from Database
 * Run: node scripts/clearUsers.js
 * WARNING: This will delete ALL users!
 */

require('dotenv').config();
const { User } = require('../models');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function clearUsers() {
  try {
    console.log('\n⚠️  WARNING: This will delete ALL users from the database!\n');
    
    // Count users
    const count = await User.count();
    
    if (count === 0) {
      console.log('✅ Database is already empty. No users to delete.\n');
      process.exit(0);
    }
    
    console.log(`Found ${count} user(s) in database.\n`);
    
    rl.question('Are you sure you want to DELETE ALL USERS? (yes/no): ', async (answer) => {
      if (answer.toLowerCase() === 'yes') {
        try {
          await User.destroy({ where: {}, truncate: true });
          console.log('\n✅ All users have been deleted successfully!\n');
        } catch (error) {
          console.error('❌ Error deleting users:', error.message);
        }
      } else {
        console.log('\n❌ Operation cancelled.\n');
      }
      
      rl.close();
      process.exit(0);
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    rl.close();
    process.exit(1);
  }
}

clearUsers();

