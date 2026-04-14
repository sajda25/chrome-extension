# Troubleshooting FAQ

## Common Issues and Solutions

### Extension Issues

#### ❌ Extension won't load in Chrome
**Errors:** "Manifest file is missing or unreadable" or "Cannot load extension"

**Solutions:**
1. Check that `manifest.json` exists in the extension folder
2. Verify JSON syntax (no trailing commas)
3. Create icon files in `extension/icons/` folder:
   - icon16.png (16×16)
   - icon48.png (48×48)
   - icon128.png (128×128)
4. Try: Remove extension → Reload folder → Load unpacked again

#### ❌ Tracking not working
**Symptoms:** Stats stay at 0, no time being recorded

**Solutions:**
1. Check if tracking is enabled:
   - Click extension → Settings → Enable tracking
2. Verify permissions granted:
   - Go to `chrome://extensions/`
   - Click extension details
   - Check "Site access" is set to "On all sites"
3. Check background service worker:
   - Go to `chrome://extensions/`
   - Click "Inspect views: service worker"
   - Look for errors in console
4. Clear storage and restart:
   ```javascript
   chrome.storage.local.clear()
   ```
   - Reload extension

#### ❌ Sites not blocking
**Symptoms:** Blocked sites still accessible

**Solutions:**
1. Enable blocking in settings:
   - Settings → Enable website blocking
2. Verify site is in blocked list:
   - Settings → Blocked Websites section
3. Check declarativeNetRequest permission in manifest
4. Reload the extension after adding sites
5. Try accessing site in new tab

#### ❌ Popup shows "Cannot read properties"
**Error:** JavaScript errors in popup

**Solutions:**
1. Open Chrome DevTools on popup:
   - Right-click extension icon
   - Inspect popup
   - Check Console for errors
2. Clear extension storage:
   ```javascript
   chrome.storage.local.clear()
   ```
3. Reload extension

#### ❌ Background service worker keeps stopping
**Symptoms:** Tracking stops after browser idle

**Solutions:**
- This is normal Manifest V3 behavior
- Service worker restarts on events
- Data is saved before worker stops
- Check for errors in service worker console

### Backend Issues

#### ❌ MongoDB connection failed
**Error:** "MongoNetworkError" or "ECONNREFUSED"

**Solutions:**
1. **Local MongoDB:**
   ```bash
   # Windows - Start MongoDB service
   net start MongoDB
   
   # Or start manually
   mongod
   
   # Verify it's running
   mongo --version
   ```

2. **MongoDB Atlas:**
   - Update `.env` file:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
     ```
   - Whitelist your IP in Atlas dashboard
   - Check connection string is correct

3. **Port conflict:**
   - Default MongoDB port is 27017
   - Check if another service is using it
   ```bash
   netstat -ano | findstr :27017
   ```

#### ❌ Backend server won't start
**Error:** "Port 5000 already in use" or "Cannot find module"

**Solutions:**
1. **Port in use:**
   ```bash
   # Find process using port 5000
   netstat -ano | findstr :5000
   
   # Kill process (replace PID)
   taskkill /PID <PID> /F
   
   # Or change port in .env
   PORT=5001
   ```

2. **Missing dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Environment variables:**
   - Verify `.env` file exists in backend folder
   - Check all required variables are set:
     - PORT
     - MONGODB_URI
     - JWT_SECRET

#### ❌ API returns 401 Unauthorized
**Symptoms:** Sync fails, API requests rejected

**Solutions:**
1. **Not logged in:**
   - Click extension → Settings
   - Register or login
   - Check "Logged in as" appears

2. **Expired token:**
   - Logout and login again
   - Tokens expire after 30 days

3. **Backend not running:**
   ```bash
   # Check if backend is running
   curl http://localhost:5000/api/health
   ```

4. **Wrong API URL:**
   - Check extension files use `http://localhost:5000/api`
   - No trailing slash

#### ❌ CORS errors
**Error:** "Access-Control-Allow-Origin" error

**Solutions:**
1. Backend should have CORS enabled (already configured)
2. Check extension is making requests to correct URL
3. For production, update CORS to specific origin:
   ```javascript
   app.use(cors({ origin: 'chrome-extension://your-extension-id' }))
   ```

### Data Sync Issues

#### ❌ Sync button shows "Failed"
**Solutions:**
1. Verify backend is running:
   ```bash
   curl http://localhost:5000/api/health
   ```
2. Check you're logged in
3. Open browser console (F12) and check Network tab for errors
4. Verify internet connection
5. Check backend logs for errors

#### ❌ Data not appearing after sync
**Solutions:**
1. Check MongoDB has data:
   ```javascript
   // In MongoDB shell
   use productivity-tracker
   db.trackingdatas.find()
   ```
2. Verify user ID matches
3. Check date range when fetching data
4. Look for errors in backend console

### Performance Issues

#### ❌ Extension slowing down browser
**Solutions:**
1. Reduce tracking frequency:
   - Modify `saveCurrentTracking` interval in background.js
2. Clear old data:
   - Settings → Clear All Data
3. Limit site stats storage:
   - Only keep top N sites per day
4. Check for infinite loops in background.js

#### ❌ High CPU usage
**Solutions:**
1. Check background service worker console for errors
2. Disable auto-sync temporarily
3. Reduce alarm frequency
4. Look for runaway intervals

### UI/Display Issues

#### ❌ Stats showing incorrect times
**Solutions:**
1. Check timezone settings
2. Verify `Date.now()` is working correctly
3. Clear storage and restart tracking
4. Check for negative time values (bug)

#### ❌ Popup layout broken
**Solutions:**
1. Clear browser cache
2. Try different zoom level
3. Check CSS files loaded correctly
4. Update Chrome to latest version

#### ❌ Dark mode not working
**Solutions:**
1. Add dark-theme.css to HTML files
2. Initialize theme in JavaScript
3. Check `data-theme` attribute on elements
4. Verify CSS custom properties

## Development Issues

#### ❌ Changes not reflecting
**Solutions:**
1. **Extension:**
   - Go to `chrome://extensions/`
   - Click refresh icon on extension
   - Or: Remove and reload extension

2. **Backend:**
   - Stop server (Ctrl+C)
   - Restart: `npm start`
   - Or use nodemon: `npm run dev`

#### ❌ Backend hot reload not working
**Solution:**
```bash
# Install nodemon globally
npm install -g nodemon

# Run with nodemon
npm run dev
```

## Data Issues

#### ❌ Lost all data
**Solutions:**
1. Check if data was synced to backend:
   - Login to extension
   - Click Sync Data
   - Check backend database

2. Export data regularly:
   - Settings → Export Data
   - Save JSON file locally

3. Restore from backup:
   - Settings → Import Data
   - Select previously exported file

#### ❌ Database queries slow
**Solutions:**
1. Add indexes (already configured):
   ```javascript
   // In MongoDB shell
   db.trackingdatas.createIndex({ user: 1, date: 1 })
   ```

2. Limit query range:
   - Don't fetch all data at once
   - Use date filters

3. Aggregate data:
   - Store pre-calculated summaries
   - Use MongoDB aggregation pipeline

## Testing Issues

#### ❌ Can't test blocking
**Solution:**
1. Add `example.com` to blocked sites
2. Visit example.com
3. Should see blocked page
4. Check console in `chrome://extensions/` for errors

#### ❌ Need test data
**Solution:**
- See `test-data.json` for sample data
- Import via settings or API
- Or browse normally for a few minutes

## Getting Help

If none of these solutions work:

1. **Check extension console:**
   - `chrome://extensions/` → Inspect service worker
   - Look for red error messages

2. **Check backend logs:**
   - Terminal where server is running
   - Look for error stack traces

3. **Enable debug mode:**
   ```javascript
   // In background.js, add:
   console.log('Debug:', { /* your data */ });
   ```

4. **Check browser compatibility:**
   - Chrome version 88+ required
   - Manifest V3 support needed

5. **Clear everything and start fresh:**
   ```bash
   # Remove extension
   # Clear MongoDB: db.dropDatabase()
   # Delete node_modules: rm -rf node_modules
   # Reinstall: npm install
   # Reload extension
   ```

6. **Report an issue:**
   - Document steps to reproduce
   - Include error messages
   - Note browser & OS versions
   - Share relevant code snippets

## Useful Commands

```bash
# Check if MongoDB is running
mongo --version
mongod --version

# Check if Node.js is installed
node --version
npm --version

# List running processes on port
netstat -ano | findstr :5000

# Kill process by PID
taskkill /PID <PID> /F

# Test backend endpoint
curl http://localhost:5000/api/health

# Check Chrome extension storage
# In extension console:
chrome.storage.local.get(console.log)

# Clear extension storage
chrome.storage.local.clear()
```

## Still having issues?

Create a detailed issue report including:
- What you were trying to do
- What happened instead
- Error messages (full text)
- Browser/OS version
- Screenshots if applicable
- Steps to reproduce

---

**Most issues are solved by simply reloading the extension or restarting the backend! 🔄**
