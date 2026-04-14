# Productivity Tracker - Quick Start Commands

## Initial Setup

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Start MongoDB
**If using local MongoDB:**
```bash
# Windows (if MongoDB is installed as service)
net start MongoDB

# Or start mongod manually
mongod
```

**If using MongoDB Atlas:**
- Update `MONGODB_URI` in `backend/.env` with your connection string

### 3. Start Backend Server
```bash
# In backend folder
npm start

# Or for development with auto-reload
npm run dev
```

Server will run on: http://localhost:5000

## Using the Extension

### Load Extension in Chrome
1. Open Chrome
2. Go to `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked"
5. Select the `extension` folder

### Test the Extension
1. Click extension icon in toolbar
2. Click settings, register an account
3. Browse some websites
4. Check stats in popup
5. Try syncing data

## Development Commands

### Backend
```bash
cd backend

# Install dependencies
npm install

# Start server
npm start

# Start with nodemon (auto-reload)
npm run dev
```

### Extension
- No build process needed
- Edit files directly
- Reload extension at `chrome://extensions/`

## Testing

### Test Backend Health
```bash
curl http://localhost:5000/api/health
```

### Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'
```

## Common Issues & Solutions

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongo --version

# Start MongoDB service
net start MongoDB
```

### Port 5000 Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Or change port in backend/.env
PORT=5001
```

### Extension Not Loading
- Check for errors in `chrome://extensions/`
- Ensure all files are present
- Create icon files (see extension/icons/README.md)

### Can't Sync Data
- Verify backend is running: http://localhost:5000/api/health
- Check if logged in (click settings icon)
- Check browser console for errors

## File Structure Reference

```
chrome extension/
├── extension/              # Chrome Extension
│   ├── manifest.json
│   ├── popup.html/js/css
│   ├── background.js
│   ├── content.js
│   ├── options.html/js/css
│   ├── report.html/js
│   ├── blocked.html
│   └── icons/             # Create PNG icons here!
│
├── backend/               # Node.js Backend
│   ├── server.js
│   ├── package.json
│   ├── .env              # Configure this!
│   ├── models/
│   ├── routes/
│   └── middleware/
│
└── Documentation
    ├── README.md          # Main documentation
    ├── SETUP.md          # Setup guide
    ├── API.md            # API documentation
    ├── DEVELOPMENT.md    # Dev notes
    └── COMMANDS.md       # This file
```

## Useful Links

- Chrome Extensions: chrome://extensions/
- Backend Health: http://localhost:5000/api/health
- MongoDB local: mongodb://localhost:27017

## Next Steps

1. ✅ Install dependencies
2. ✅ Start MongoDB
3. ✅ Start backend server
4. ✅ Load extension
5. ✅ Create icons (see extension/icons/README.md)
6. ✅ Register account
7. ✅ Start tracking!

---

For detailed documentation, see README.md
