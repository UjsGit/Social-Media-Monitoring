# OSINT Dashboard API Contract

This document outlines the API endpoints, request parameters, and response schemas required by the OSINT Dashboard frontend.

All endpoints should be prefixed with your base API URL (e.g., `https://api.example.com/v1`).

---

## 1. Dashboard Metrics

**Endpoint:** `GET /dashboard/metrics`

**Description:** Retrieves aggregated high-level metrics for the dashboard overview cards.

**Response Schema:**
```json
{
  "totalMentions": {
    "value": 14203,
    "formatted": "14,203",
    "trend": "+12% 1h",
    "trendValue": 12
  },
  "highAlerts": {
    "value": 8,
    "formatted": "8",
    "trend": "+2 1h",
    "trendValue": 2
  },
  "activeSources": {
    "value": 124,
    "formatted": "124",
    "trend": "Stable",
    "trendValue": 0
  },
  "sentimentShift": {
    "value": -15,
    "formatted": "-15%",
    "trend": "Negative trend",
    "trendValue": -15
  },
  "sparklineData": [
    { "value": 40 },
    { "value": 30 },
    { "value": 45 },
    { "value": 50 }
  ]
}
```
**HTTP Status Codes:** `200 OK`, `401 Unauthorized`, `500 Internal Server Error`

---

## 2. Dashboard Charts

**Endpoint:** `GET /dashboard/charts`

**Description:** Retrieves time-series data for the dashboard charts.

**Response Schema:**
```json
{
  "mentionsOverTime": [
    { "time": "00:00", "mentions": 150 }
  ],
  "sentimentTrend": [
    { "time": "00:00", "positive": 20, "negative": 15, "neutral": 5 }
  ],
  "topHashtags": [
    { "name": "#breach", "count": 4200 }
  ],
  "topKeywords": [
    { "name": "OPERATION_ZERO", "count": 3200 }
  ],
  "platformDistribution": [
    { "platform": "Twitter", "count": 4500 }
  ],
  "riskDistribution": [
    { "risk": "critical", "count": 15 }
  ],
  "countryDistribution": [
    { "country": "United States", "count": 3500 }
  ]
}
```
**HTTP Status Codes:** `200 OK`

---

## 3. Posts (Evidence Table)

**Endpoint:** `GET /posts`

**Description:** Retrieves the feed of intercepted communications or OSINT posts.

**Request Parameters (Query String):**
- `page` (integer, optional) - default 1
- `limit` (integer, optional) - default 100
- `keyword` (string, optional) - Filter by keyword match

**Response Schema:**
```json
{
  "data": [
    {
      "id": "7128-0001",
      "time": "14:30:00 Z",
      "timestamp": 1691234567890,
      "source": "darkweb",
      "author": "anon_892",
      "content": "DB dump available for OPERATION_ZERO. Over 5M records...",
      "keyword": "OPERATION_ZERO",
      "hashtags": ["#breach", "#leak"],
      "sentiment": -0.9,
      "risk": "critical",
      "location": "London",
      "engagement": {
        "likes": 500,
        "shares": 120,
        "comments": 45,
        "views": 10000
      }
    }
  ],
  "total": 15420
}
```
**HTTP Status Codes:** `200 OK`

---

## 4. Alerts

**Endpoint:** `GET /alerts`

**Description:** Retrieves the active alerts rail data.

**Response Schema:**
```json
[
  {
    "id": "ALT-1001",
    "title": "Mass Data Leak Detected",
    "description": "Automated detection system flagged activity...",
    "severity": "critical",
    "source": "darkweb",
    "time": "10:42 Z",
    "timestamp": 1691234567890,
    "status": "new"
  }
]
```
**HTTP Status Codes:** `200 OK`

---

## 5. Map Incidents

**Endpoint:** `GET /map/incidents`

**Description:** Retrieves geo-located incidents for the map view.

**Response Schema:**
```json
[
  {
    "id": "MAP-0",
    "pos": [51.505, -0.09],
    "label": "London Cluster A",
    "intensity": "critical",
    "city": "London",
    "country": "United Kingdom",
    "mentionCount": 850,
    "riskScore": 95
  }
]
```
**HTTP Status Codes:** `200 OK`

---

## 6. Media Analysis

**Endpoint:** `GET /media`

**Description:** Retrieves intercepted media along with analysis metadata (OCR, face detection).

**Response Schema:**
```json
[
  {
    "id": "MEDIA-0",
    "type": "image",
    "url": "https://cdn.example.com/media/123",
    "thumbnail": "https://cdn.example.com/media/123/thumb",
    "platform": "Telegram",
    "timestamp": 1691234567890,
    "ocrText": ["CONFIDENTIAL - DO NOT DISTRIBUTE"],
    "detectedFacesCount": 2,
    "objectsDetected": ["Laptop", "Monitor"],
    "confidenceScore": 98
  }
]
```
**HTTP Status Codes:** `200 OK`

---

## 7. Relationship Hierarchy

**Endpoint:** `GET /hierarchy`

**Description:** Retrieves the graph structure for entity relationships.

**Response Schema:**
```json
{
  "name": "OPERATION_ZERO",
  "attributes": {
    "type": "Keyword",
    "mentions": "14,203"
  },
  "children": [
    {
      "name": "#breach",
      "attributes": {
        "type": "Hashtag"
      },
      "children": [
        {
          "name": "Alpha_Team",
          "attributes": {
            "type": "Account",
            "platform": "Telegram"
          }
        }
      ]
    }
  ]
}
```
**HTTP Status Codes:** `200 OK`
