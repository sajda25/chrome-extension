# Quick Setup Guide

## Step 1: Install MongoDB

### Windows:
1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB will start automatically as a service

### Or use MongoDB Atlas (Cloud):
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string and update in backend/.env

## Step 2: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server is running on port 5000
```

## Step 3: Install Chrome Extension

1. Open Chrome
2. Go to: `chrome://extensions/`
3. Enable "Developer mode" (top-right toggle)
4. Click "Load unpacked"
5. Select the `extension` folder
6. Pin the extension to your toolbar

## Step 4: First Use

1. **Click the extension icon**
2. **Click settings (⚙️)**
3. **Register a new account**:
   - Enter email
   - Enter password (min 6 characters)
   - Click "Register"
4. **Configure settings**:
   - Enable tracking
   - Add distracting sites (e.g., facebook.com, youtube.com)
   - Set work hours (optional)
5. **Save settings**

## Step 5: Start Tracking

1. Browse normally - tracking happens automatically
2. Click extension icon to see stats
3. View full reports anytime
4. Sync data to cloud for backup

## Testing

1. Visit different websites
2. Check popup - you should see time being tracked
3. Try blocking a site
4. View the full report
5. Test sync functionality

## Common Issues

### Backend won't start:
- Make sure MongoDB is running
- Check if port 5000 is available
- Verify .env file settings

### Extension not working:
- Check if extension is enabled
- Look for errors in chrome://extensions/
- Make sure background service worker is running

### Sync not working:
- Ensure backend is running on port 5000
- Check if you're logged in
- Verify network connection

## Need Help?

Check the main README.md for detailed documentation and troubleshooting steps.
