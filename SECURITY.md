# Security Policy

## Supported Versions

Currently supported versions with security updates:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability, please follow these steps:

### 1. **DO NOT** open a public issue

Security vulnerabilities should not be publicly disclosed until a fix is available.

### 2. Report via Email

Send details to: **security@productivity-tracker.com** (replace with actual email)

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

### 3. Response Time

- **Initial Response**: Within 48 hours
- **Status Update**: Within 7 days
- **Fix Timeline**: Depends on severity

### 4. Severity Levels

**Critical** (Fix within 24-48 hours)
- Remote code execution
- Authentication bypass
- Data breach potential

**High** (Fix within 1 week)
- Privilege escalation
- Injection vulnerabilities
- XSS vulnerabilities

**Medium** (Fix within 2 weeks)
- CSRF vulnerabilities
- Information disclosure
- Denial of service

**Low** (Fix in next release)
- Minor information leaks
- Best practice violations

## Security Best Practices

### For Users

1. **Keep Extension Updated**
   - Enable automatic updates
   - Check for updates regularly

2. **Strong Passwords**
   - Use unique passwords
   - Minimum 12 characters
   - Mix of letters, numbers, symbols

3. **Backend Security**
   - Change default JWT secret
   - Use strong MongoDB passwords
   - Enable MongoDB authentication
   - Use HTTPS in production

4. **Data Protection**
   - Export data regularly
   - Don't share authentication tokens
   - Log out on shared computers

### For Developers

1. **Code Security**
   - Never commit secrets to Git
   - Use environment variables
   - Validate all inputs
   - Sanitize user data
   - Use prepared statements

2. **Authentication**
   - Use JWT securely
   - Implement rate limiting
   - Hash passwords with bcrypt
   - Use HTTPS only

3. **API Security**
   - Protect all sensitive endpoints
   - Implement CORS properly
   - Rate limit API requests
   - Log security events

4. **Extension Security**
   - Minimize permissions
   - Validate message sources
   - Use Content Security Policy
   - Avoid eval() and innerHTML

## Known Security Considerations

### Current Implementation

1. **Local Storage**
   - Data stored in Chrome local storage
   - Not encrypted by default
   - Accessible to extension only

2. **JWT Tokens**
   - Stored in local storage
   - 30-day expiration
   - Should be rotated regularly

3. **API Communication**
   - Uses HTTP in development
   - Should use HTTPS in production
   - No rate limiting by default

4. **Password Storage**
   - Hashed with bcrypt
   - Salt rounds: 10
   - Never stored in plain text

### Recommendations for Production

1. **Enable HTTPS**
   ```javascript
   // Only allow HTTPS in production
   if (process.env.NODE_ENV === 'production') {
     app.use((req, res, next) => {
       if (!req.secure) {
         return res.redirect('https://' + req.headers.host + req.url);
       }
       next();
     });
   }
   ```

2. **Add Rate Limiting**
   ```bash
   npm install express-rate-limit
   ```
   ```javascript
   const rateLimit = require('express-rate-limit');
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });
   
   app.use('/api/', limiter);
   ```

3. **Enable Helmet.js**
   ```bash
   npm install helmet
   ```
   ```javascript
   const helmet = require('helmet');
   app.use(helmet());
   ```

4. **MongoDB Security**
   - Enable authentication
   - Use connection string with credentials
   - Restrict IP whitelist
   - Use replica sets for production

5. **JWT Secret**
   - Use strong, random secret
   - Rotate periodically
   - Different secret per environment
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

## Security Checklist

Before deploying to production:

- [ ] JWT_SECRET is strong and unique
- [ ] MongoDB has authentication enabled
- [ ] HTTPS is configured
- [ ] CORS is properly configured
- [ ] Rate limiting is enabled
- [ ] Helmet.js is configured
- [ ] All dependencies are updated
- [ ] No secrets in code
- [ ] .env is in .gitignore
- [ ] Input validation on all endpoints
- [ ] Error messages don't leak info
- [ ] Logging is configured
- [ ] Backup system is in place

## Disclosure Policy

- Security researchers are thanked publicly (with permission)
- CVE IDs assigned when appropriate
- Security advisories published after fix
- Credit given to reporters

## Updates and Patches

Security updates will be released as:
- **Patch versions** for critical issues (1.0.x)
- **Minor versions** for important updates (1.x.0)

Users will be notified via:
- Extension update notification
- Release notes
- Security advisory

## Contact

- **Security Issues**: security@productivity-tracker.com
- **General Questions**: support@productivity-tracker.com
- **GitHub Issues**: For non-security bugs

---

**Thank you for helping keep Productivity Tracker secure!** 🔒
