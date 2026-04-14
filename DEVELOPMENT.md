# Productivity Tracker - Development Notes

## Architecture Overview

### Extension Architecture
- **Manifest V3**: Uses service workers instead of background pages
- **Storage**: Chrome's local storage API for offline capability
- **Time Tracking**: Tracks active tab changes and calculates time spent
- **Blocking**: Uses declarativeNetRequest API for blocking sites

### Backend Architecture
- **RESTful API**: Standard REST endpoints
- **JWT Authentication**: Stateless authentication
- **MongoDB**: NoSQL database for flexible data storage
- **Mongoose ODM**: Schema validation and data modeling

## Key Design Decisions

### 1. Time Tracking
- Tracks time in seconds for precision
- Uses alarms API for periodic saves
- Resets daily at midnight
- Distinguishes between productive and distracting time

### 2. Website Blocking
- Uses Manifest V3's declarativeNetRequest
- Dynamic rules updated from settings
- Custom blocked page instead of generic error

### 3. Data Sync
- Manual sync button + auto-sync every 30 minutes
- Stores data locally first, syncs as backup
- Date-based aggregation for reports

### 4. Privacy
- All data stored locally by default
- Cloud sync is optional
- No telemetry or analytics
- User owns their data

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  email: String,
  password: String (hashed),
  preferences: {
    blockedSites: [String],
    distractingSites: [String],
    productiveSites: [String],
    workHours: {...},
    trackingEnabled: Boolean,
    blockingEnabled: Boolean
  },
  createdAt: Date,
  lastSync: Date
}
```

### TrackingData Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref to User),
  date: Date (daily, at midnight),
  dailyStats: {
    productive: Number (seconds),
    distracting: Number (seconds)
  },
  siteStats: Map<String, {
    time: Number,
    visits: Number,
    lastVisit: Date
  }>,
  createdAt: Date,
  updatedAt: Date
}
```

## Extension Components

### Background Service Worker (background.js)
- Tracks active tabs and URLs
- Calculates time spent
- Handles alarms for daily reset
- Manages blocking rules
- Performs auto-sync

### Popup (popup.html/js)
- Shows current stats
- Quick actions (block, sync)
- Links to settings and reports

### Options Page (options.html/js)
- User authentication
- Site management
- Preferences configuration
- Data export/import

### Content Script (content.js)
- Detects user activity
- Helps distinguish active vs idle time
- Minimal footprint

### Report Page (report.html/js)
- Detailed statistics view
- Top sites visualization
- Export functionality

## API Endpoints Summary

**Auth**: `/api/auth/*`
- Register, Login

**Tracking**: `/api/tracking/*`
- Sync, Get data, Delete data

**Reports**: `/api/reports/*`
- Daily, Weekly, Monthly reports

**User**: `/api/user/*`
- Profile, Preferences, Stats

## Security Considerations

1. **Password Security**
   - Bcrypt hashing with salt
   - Minimum 6 characters
   - Password never returned in API responses

2. **JWT Security**
   - Signed with secret key
   - 30-day expiration
   - Stored in extension local storage

3. **Input Validation**
   - Express-validator for request validation
   - Mongoose schema validation
   - Sanitize user inputs

4. **CORS**
   - Enabled for development
   - Should restrict to extension origin in production

## Performance Optimizations

1. **Extension**
   - Debounced tracking updates
   - Efficient storage queries
   - Lazy loading of reports

2. **Backend**
   - Indexed database queries
   - Aggregation pipelines for reports
   - Connection pooling

## Testing Checklist

- [ ] Time tracking accuracy
- [ ] Website blocking functionality
- [ ] Data persistence across browser restarts
- [ ] Sync with backend
- [ ] Authentication flow
- [ ] Report generation
- [ ] Work hours feature
- [ ] Data export/import
- [ ] Error handling
- [ ] Edge cases (midnight rollover, etc.)

## Known Limitations

1. **Extension**
   - Cannot track incognito tabs
   - Requires constant Chrome instance
   - Limited by Chrome's storage quota (5MB)

2. **Backend**
   - No pagination on large datasets
   - No real-time updates
   - Single server instance

## Future Improvements

### Extension
- [ ] Add charts to popup
- [ ] Browser notifications
- [ ] Keyboard shortcuts
- [ ] Import/export settings
- [ ] Dark mode

### Backend
- [ ] GraphQL API
- [ ] Real-time sync with WebSockets
- [ ] Advanced analytics
- [ ] Team/organization support
- [ ] API rate limiting

### Features
- [ ] Pomodoro timer
- [ ] Goals and achievements
- [ ] Browser history analysis
- [ ] AI suggestions
- [ ] Mobile companion app

## Debugging Tips

### Extension Issues
1. Check `chrome://extensions/` for errors
2. Inspect background service worker console
3. Check Chrome storage: `chrome.storage.local.get(console.log)`
4. Look at network requests in DevTools

### Backend Issues
1. Check server console for errors
2. Verify MongoDB connection
3. Test endpoints with Postman
4. Check JWT token validity

## Deployment

### Extension
1. Test thorough ly in dev mode
2. Update manifest version
3. Create icons (16, 48, 128 px)
4. Zip the extension folder
5. Upload to Chrome Web Store

### Backend
1. Set NODE_ENV=production
2. Use strong JWT_SECRET
3. Configure MongoDB Atlas
4. Deploy to Heroku/AWS/Vercel
5. Set up HTTPS
6. Update API_URL in extension

## Maintenance

- Regular security updates for dependencies
- Monitor error logs
- Backup database regularly
- Review and optimize slow queries
- Update documentation

## Resources

- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [MongoDB Docs](https://www.mongodb.com/docs/)
- [Express.js Docs](https://expressjs.com/)
- [JWT Best Practices](https://jwt.io/introduction)
