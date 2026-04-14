# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Auth Endpoints

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com"
  }
}
```

### Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com"
  }
}
```

---

## Tracking Endpoints

### Sync Data
**POST** `/tracking/sync` 🔒

**Request Body:**
```json
{
  "siteStats": {
    "google.com": {
      "time": 3600,
      "visits": 10,
      "lastVisit": "2024-03-01T12:00:00Z"
    }
  },
  "dailyStats": {
    "productive": 7200,
    "distracting": 1800
  },
  "date": "2024-03-01T12:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Data synced successfully",
  "data": { /* tracking data object */ }
}
```

### Get Tracking Data
**GET** `/tracking/data?startDate=2024-03-01&endDate=2024-03-07` 🔒

**Response:**
```json
{
  "success": true,
  "count": 7,
  "data": [
    {
      "_id": "id",
      "user": "user_id",
      "date": "2024-03-01",
      "dailyStats": {
        "productive": 7200,
        "distracting": 1800
      },
      "siteStats": { /* map of sites */ }
    }
  ]
}
```

### Get Today's Data
**GET** `/tracking/today` 🔒

**Response:**
```json
{
  "success": true,
  "data": {
    "dailyStats": {
      "productive": 3600,
      "distracting": 900
    },
    "siteStats": { /* map of sites */ }
  }
}
```

### Delete Tracking Data
**DELETE** `/tracking/data/:date` 🔒

**Response:**
```json
{
  "success": true,
  "message": "Data deleted successfully"
}
```

---

## Report Endpoints

### Daily Report
**GET** `/reports/daily?date=2024-03-01` 🔒

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalTime": 9000,
      "productiveTime": 7200,
      "distractingTime": 1800,
      "sitesVisited": 15,
      "productivityScore": 80
    },
    "topSites": [
      {
        "domain": "google.com",
        "time": 3600,
        "visits": 10
      }
    ],
    "insights": [
      "Excellent productivity today!",
      "Most time spent on google.com"
    ],
    "date": "2024-03-01"
  }
}
```

### Weekly Report
**GET** `/reports/weekly` 🔒

**Response:**
```json
{
  "success": true,
  "data": {
    "reportType": "weekly",
    "startDate": "2024-02-25",
    "endDate": "2024-03-03",
    "summary": {
      "totalTime": 63000,
      "productiveTime": 50400,
      "distractingTime": 12600,
      "sitesVisited": 45,
      "productivityScore": 80,
      "daysTracked": 7
    },
    "topSites": [ /* array of sites */ ],
    "dailyBreakdown": [
      {
        "date": "2024-02-25",
        "productive": 7200,
        "distracting": 1800
      }
    ]
  }
}
```

### Monthly Report
**GET** `/reports/monthly` 🔒

Similar structure to weekly report but for last 30 days.

---

## User Endpoints

### Get Profile
**GET** `/user/profile` 🔒

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "email": "user@example.com",
    "preferences": {
      "blockedSites": ["facebook.com"],
      "distractingSites": ["youtube.com"],
      "productiveSites": ["github.com"],
      "workHours": {
        "enabled": true,
        "start": "09:00",
        "end": "17:00"
      },
      "trackingEnabled": true,
      "blockingEnabled": false
    },
    "createdAt": "2024-01-01",
    "lastSync": "2024-03-01"
  }
}
```

### Update Preferences
**PUT** `/user/preferences` 🔒

**Request Body:**
```json
{
  "blockedSites": ["facebook.com", "twitter.com"],
  "trackingEnabled": true,
  "blockingEnabled": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Preferences updated successfully",
  "data": { /* updated preferences */ }
}
```

### Get User Statistics
**GET** `/user/stats` 🔒

**Response:**
```json
{
  "success": true,
  "data": {
    "totalTime": 360000,
    "totalProductive": 288000,
    "totalDistracting": 72000,
    "totalDaysTracked": 30,
    "avgProductivityScore": 80,
    "lastSync": "2024-03-01"
  }
}
```

---

## Error Responses

All endpoints may return error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [ /* validation errors if any */ ]
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

Currently, no rate limiting is implemented. For production use, consider adding rate limiting middleware.

## CORS

CORS is enabled for all origins in development. For production, restrict to your extension's origin.
