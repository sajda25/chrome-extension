# Changelog

All notable changes to Productivity Tracker will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-03-01

### Added
- **Core Tracking**
  - Automatic time tracking for all websites
  - Distinction between productive and distracting time
  - Daily statistics and productivity scores
  - Site visit counting and time aggregation

- **Website Blocking**
  - Block distracting websites
  - Custom blocked site page
  - Dynamic blocking rules using Manifest V3
  - Quick block from popup interface

- **User Interface**
  - Modern gradient popup design
  - Settings/options page
  - Detailed report viewer
  - Blocked site notification page

- **Backend API (MERN Stack)**
  - User authentication (JWT)
  - Data synchronization across devices
  - MongoDB integration for data persistence
  - RESTful API endpoints

- **Reports & Analytics**
  - Daily productivity reports
  - Weekly and monthly aggregated reports
  - Top websites visualization
  - Productivity insights and suggestions

- **Data Management**
  - Local storage with Chrome Storage API
  - Cloud sync (manual and automatic)
  - Export data as JSON
  - Clear all data functionality

- **Customization**
  - Work hours configuration
  - Site categorization (productive/distracting)
  - Custom blocked sites list
  - Tracking enable/disable toggle

- **Enhanced Features**
  - 🎯 Pomodoro focus timer (25/5/15 min sessions)
  - 🔔 Smart notifications (break reminders, alerts)
  - ⌨️ Keyboard shortcuts for quick actions
  - 🌙 Dark mode with auto-detection
  - 📥 Data import/export via API

### Technical
- Manifest V3 compliance
- Service worker background script
- Content script for activity detection
- Declarative Net Request API for blocking
- Alarm API for scheduled tasks
- MongoDB schemas and models
- Express.js REST API
- JWT authentication
- Password hashing with bcrypt

### Documentation
- Complete README with setup instructions
- API documentation with all endpoints
- Development notes and architecture guide
- Quick setup guide (SETUP.md)
- Command reference (COMMANDS.md)
- Feature enhancements guide (FEATURES.md)

### Security
- Password hashing with bcryptjs
- JWT token authentication
- Protected API routes
- CORS configuration
- Input validation

## [Upcoming in v1.1.0]

### Planned
- [ ] Charts and graphs with Chart.js
- [ ] Weekly productivity goals
- [ ] Website auto-categorization
- [ ] Time limits for specific sites
- [ ] Focus mode (block all distractions)
- [ ] CSV export for data analysis
- [ ] Productivity streaks tracking
- [ ] Browser history analysis
- [ ] Custom report templates

### Under Consideration
- [ ] Mobile companion app
- [ ] Team/group features
- [ ] Integration with productivity tools (Trello, Asana)
- [ ] AI-powered productivity suggestions
- [ ] Voice commands
- [ ] Gamification (badges, points)

## Version History

### v1.0.0 (Current)
- Initial release with core features
- Full MERN stack implementation
- Essential productivity tracking tools

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to contribute to this project.

## Support

For bug reports and feature requests, please open an issue on the project repository.
