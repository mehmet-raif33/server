/**
 * Check Users in Database
 * Run: node scripts/checkUsers.js
 */

require('dotenv').config();
const { User } = require('../models');

async function checkUsers() {
  try {
    console.log('\n🔍 Checking users in database...\n');
    
    const users = await User.findAll({
      attributes: ['id', 'username', 'email', 'createdAt'],
      order: [['createdAt', 'DESC']],
    });

    if (users.length === 0) {
      console.log('❌ No users found in database\n');
      return;
    }

    console.log(`✅ Found ${users.length} user(s):\n`);
    console.log('─'.repeat(80));
    console.log('ID  | Username      | Email                    | Created At');
    console.log('─'.repeat(80));

    users.forEach(user => {
      const id = user.id.toString().padEnd(3);
      const username = user.username.padEnd(13);
      const email = user.email.padEnd(24);
      const createdAt = new Date(user.createdAt).toLocaleString();
      console.log(`${id} | ${username} | ${email} | ${createdAt}`);
    });

    console.log('─'.repeat(80));
    console.log('');
    
    // Check for duplicates
    const usernames = users.map(u => u.username);
    const emails = users.map(u => u.email);
    
    const duplicateUsernames = usernames.filter((item, index) => usernames.indexOf(item) !== index);
    const duplicateEmails = emails.filter((item, index) => emails.indexOf(item) !== index);
    
    if (duplicateUsernames.length > 0) {
      console.log('⚠️  Duplicate usernames found:', duplicateUsernames);
    }
    
    if (duplicateEmails.length > 0) {
      console.log('⚠️  Duplicate emails found:', duplicateEmails);
    }
    
    if (duplicateUsernames.length === 0 && duplicateEmails.length === 0) {
      console.log('✅ No duplicate usernames or emails found\n');
    }

  } catch (error) {
    console.error('❌ Error checking users:', error.message);
  } finally {
    process.exit(0);
  }
}

checkUsers();

