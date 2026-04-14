# Contributing to Productivity Tracker

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## 🤝 How to Contribute

### Reporting Bugs

Before creating a bug report:
1. Check if the issue already exists
2. Make sure you're using the latest version
3. Test with a clean installation

When creating a bug report, include:
- **Description**: Clear description of the bug
- **Steps to Reproduce**: Detailed steps to reproduce the issue
- **Expected Behavior**: What you expected to happen
- **Actual Behavior**: What actually happened
- **Screenshots**: If applicable
- **Environment**: OS, Chrome version, extension version
- **Console Errors**: Any errors from browser console

### Suggesting Features

Feature suggestions are welcome! Please include:
- **Use Case**: Why this feature would be useful
- **Proposed Solution**: How you envision it working
- **Alternatives**: Other approaches you've considered
- **Priority**: How important is this to you

### Pull Requests

1. **Fork the Repository**
   ```bash
   git clone https://github.com/your-username/productivity-tracker.git
   cd productivity-tracker
   ```

2. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

3. **Make Your Changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test Your Changes**
   - Test the extension manually
   - Ensure no console errors
   - Check all affected features

5. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Add: Brief description of your changes"
   ```

   Commit message format:
   - `Add: New feature`
   - `Fix: Bug description`
   - `Update: Component changes`
   - `Refactor: Code improvements`
   - `Docs: Documentation updates`

6. **Push to GitHub**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create Pull Request**
   - Go to the repository on GitHub
   - Click "New Pull Request"
   - Describe your changes
   - Reference any related issues

## 💻 Development Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- Chrome browser
- Git

### Setup Instructions

1. **Clone Repository**
   ```bash
   git clone https://github.com/your-username/productivity-tracker.git
   cd productivity-tracker
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your settings
   npm run dev
   ```

3. **Load Extension**
   - Open Chrome
   - Go to `chrome://extensions/`
   - Enable Developer mode
   - Click "Load unpacked"
   - Select `extension` folder

### Project Structure

```
chrome extension/
├── extension/          # Chrome extension files
│   ├── manifest.json  # Extension configuration
│   ├── popup.*       # Main popup
│   ├── background.js # Service worker
│   ├── content.js    # Content script
│   ├── options.*     # Settings page
│   └── ...
├── backend/           # Node.js backend
│   ├── server.js     # Express server
│   ├── models/       # Database models
│   ├── routes/       # API routes
│   └── middleware/   # Custom middleware
└── docs/             # Documentation
```

## 📝 Code Style Guidelines

### JavaScript

- Use modern ES6+ syntax
- Use `const` and `let`, avoid `var`
- Use arrow functions where appropriate
- Add JSDoc comments for functions
- Handle errors gracefully
- Use async/await instead of callbacks

**Example:**
```javascript
/**
 * Calculate productivity score
 * @param {number} productive - Productive time in seconds
 * @param {number} distracting - Distracting time in seconds
 * @returns {number} Productivity score (0-100)
 */
function calculateProductivityScore(productive, distracting) {
  const total = productive + distracting;
  return total > 0 ? Math.round((productive / total) * 100) : 0;
}
```

### HTML/CSS

- Use semantic HTML5 elements
- Keep CSS modular and organized
- Use CSS variables for theming
- Follow BEM naming convention where appropriate
- Ensure accessibility (ARIA labels, alt text)

### Backend (Node.js)

- Follow REST API conventions
- Use proper HTTP status codes
- Validate all inputs
- Handle errors with try-catch
- Use middleware for common tasks
- Keep routes thin, logic in controllers

## 🧪 Testing

### Manual Testing Checklist

**Extension:**
- [ ] Time tracking works correctly
- [ ] Sites are blocked properly
- [ ] Popup displays accurate stats
- [ ] Settings save and persist
- [ ] Reports generate correctly
- [ ] Sync works with backend
- [ ] No console errors

**Backend:**
- [ ] Registration works
- [ ] Login works
- [ ] Authentication protects routes
- [ ] Data syncs correctly
- [ ] Reports generate
- [ ] Error handling works

### Testing Tips

1. **Use incognito mode** for fresh state testing
2. **Clear storage** between tests
3. **Test edge cases** (no data, lots of data)
4. **Check memory usage** in Task Manager
5. **Test on different screen sizes**

## 📚 Documentation

When adding features:
- Update README.md
- Add to CHANGELOG.md
- Update API.md if adding endpoints
- Add inline code comments
- Create examples if needed

## 🎨 UI/UX Guidelines

- Keep the interface simple and intuitive
- Maintain the existing design language
- Use the color scheme: Purple/Blue gradient (#667eea to #764ba2)
- Ensure responsive design
- Support dark mode
- Add loading states
- Show error messages clearly

## 🔒 Security

- Never commit API keys or secrets
- Use environment variables for sensitive data
- Validate all user inputs
- Sanitize data before storing
- Follow OWASP guidelines
- Use HTTPS in production

## 📦 Submitting Your Contribution

Before submitting:
1. ✅ Code follows style guidelines
2. ✅ All features work as expected
3. ✅ No console errors or warnings
4. ✅ Documentation is updated
5. ✅ Commit messages are clear
6. ✅ Branch is up to date with main

## 🏆 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in the extension

## ❓ Questions?

- Open an issue with the "question" label
- Reach out to maintainers
- Check existing documentation

## 📜 Code of Conduct

### Our Standards

- Be respectful and inclusive
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy towards others

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Publishing private information
- Other unprofessional conduct

### Enforcement

Violations may result in:
1. Warning
2. Temporary ban
3. Permanent ban

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to Productivity Tracker! 🚀**
