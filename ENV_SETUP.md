# Environment Setup Guide

## Required Environment Variables

The server requires a `.env` file to run properly. Create a `.env` file in the `server` directory with the following content:

### Minimum Required Configuration:

```env
# Server Configuration
PORT=5000

# JWT Configuration (REQUIRED - DO NOT SKIP THIS!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345

# Client URL
CLIENT_URL=http://localhost:3000
```

### Optional (for Google OAuth):

```env
# Google OAuth (Optional - only if you want Google login)
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```

## Important Notes:

1. **JWT_SECRET is REQUIRED** - Without it, authentication will not work
2. Generate a strong random string for JWT_SECRET in production
3. Never commit the `.env` file to version control
4. The `.gitignore` file already includes `.env` to prevent accidental commits

## Quick Setup:

1. Copy the content above
2. Create a file named `.env` in the `server` directory
3. Paste the content and adjust values as needed
4. Restart the server

## Troubleshooting:

If you see the error:
```
❌ FATAL ERROR: JWT_SECRET is not defined in .env file!
```

This means you haven't created the `.env` file or the JWT_SECRET variable is missing.

