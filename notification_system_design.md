# Stage 1 - Notification System API Design

## Objective

Design a notification system for students that supports:

* In-App Notifications
* Real-Time Notifications
* Read/Unread Tracking
* Notification Filtering
* Priority Notifications

## Notification Types

* Event
* Result
* Placement

---

## API 1: Get All Notifications

### Endpoint

```http
GET /api/notifications
```

### Headers

```http
Authorization: Bearer <token>
Content-Type: application/json
```

### Response

```json
[
  {
    "id": "1",
    "type": "Placement",
    "message": "Microsoft Hiring",
    "isRead": false,
    "createdAt": "2026-06-10T10:00:00Z"
  }
]
```

---

## API 2: Get Notifications By Type

### Endpoint

```http
GET /api/notifications?type=Placement
```

### Response

```json
[
  {
    "id": "1",
    "type": "Placement",
    "message": "Microsoft Hiring"
  }
]
```

---

## API 3: Get Priority Notifications

### Endpoint

```http
GET /api/notifications/priority?limit=10
```

### Response

```json
[
  {
    "id": "1",
    "type": "Placement",
    "message": "Microsoft Hiring"
  }
]
```

---

## API 4: Create Notification

### Endpoint

```http
POST /api/notifications
```

### Request

```json
{
  "studentId": "123",
  "type": "Placement",
  "message": "Microsoft Hiring"
}
```

### Response

```json
{
  "message": "Notification created successfully"
}
```

---

## API 5: Mark Notification as Read

### Endpoint

```http
PUT /api/notifications/:id/read
```

### Response

```json
{
  "message": "Notification marked as read"
}
```

---

## Real-Time Notifications

The system uses WebSockets.

### Flow

1. Admin creates notification.
2. Notification is stored in database.
3. WebSocket server sends notification instantly.
4. Student receives notification without refreshing the page.

### Architecture

```text
Admin
  |
  v
Notification Service
  |
  v
Database
  |
  v
WebSocket Server
  |
  v
Student Application
```

---

# Stage 2 - Database Design

## Database Choice

MongoDB is chosen because:

* Easy to use
* Flexible document structure
* Good for notification data
* Supports scaling

---

## Notification Schema

```json
{
  "_id": "ObjectId",
  "studentId": "123",
  "type": "Placement",
  "message": "Microsoft Hiring",
  "isRead": false,
  "createdAt": "2026-06-10T10:00:00Z"
}
```

---

## Create Notification

```javascript
db.notifications.insertOne({
  studentId: "123",
  type: "Placement",
  message: "Microsoft Hiring",
  isRead: false,
  createdAt: new Date()
});
```

---

## Get Notifications

```javascript
db.notifications.find({
  studentId: "123"
});
```

---

## Mark Read

```javascript
db.notifications.updateOne(
  { _id: ObjectId(id) },
  {
    $set: {
      isRead: true
    }
  }
);
```

---

## Challenges as Data Grows

* Large collection size
* Slow queries
* More storage required

---

## Solutions

* Indexing
* Pagination
* Redis Cache
* Database Scaling

---

# Stage 3 - Query Optimization

## Existing Query

```sql
SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt ASC;
```

---

## Is It Correct?

Yes.

It correctly retrieves unread notifications for a student.

---

## Why Is It Slow?

The database contains:

* 50,000 students
* 5,000,000 notifications

Without indexes the database scans many records before finding matching rows.

---

## Solution

Create a composite index:

```sql
CREATE INDEX idx_notifications
ON notifications(studentID, isRead, createdAt);
```

Benefits:

* Faster searching
* Faster sorting
* Better performance

---

## Should We Index Every Column?

No.

Reasons:

* Extra storage
* Slower inserts
* Slower updates

Only frequently searched columns should be indexed.

---

## Placement Notifications in Last 7 Days

```sql
SELECT DISTINCT studentID
FROM notifications
WHERE notificationType = 'Placement'
AND createdAt >= NOW() - INTERVAL 7 DAY;
```

---

# Stage 4 - Performance Improvements

## Problem

Notifications are loaded every time the page refreshes.

This increases database load.

---

## Solution 1: Pagination

Example:

```http
GET /notifications?page=1&limit=20
```

Advantages:

* Faster response
* Less data transfer

---

## Solution 2: Redis Cache

Store frequently accessed notifications.

Advantages:

* Very fast access
* Less database load

---

## Solution 3: WebSockets

Send notifications instantly.

Advantages:

* Real-time updates
* No repeated API calls

---

## Solution 4: Database Indexing

Advantages:

* Faster queries
* Better user experience

---

# Stage 5 - Mass Notification Design

## Existing Approach

```text
For each student:
    Send Email
    Save Notification
```

Problems:

* Slow
* Sequential processing
* Timeout risk

---

## Proposed Solution

Use a Message Queue.

### Architecture

```text
HR Portal
   |
   v
Notification Service
   |
   v
Message Queue
   |
   +---- Email Worker
   |
   +---- Notification Worker
```

---

## Workflow

1. HR clicks Notify All.
2. 50,000 notification jobs are added to queue.
3. Workers process jobs in parallel.
4. Emails are sent.
5. Notifications are stored.
6. Failed jobs are retried.

---

## Benefits

* Faster processing
* Scalable system
* Reliable delivery

---

# Stage 6 - Priority Notification Logic

## Objective

Show the most important notifications first.

---

## Priority Order

1. Placement
2. Result
3. Event

---

## Priority Weights

| Type      | Weight |
| --------- | ------ |
| Placement | 3      |
| Result    | 2      |
| Event     | 1      |

---

## Rule

If two notifications have the same type, the latest notification gets higher priority.

---

## Example

| Type      | Message             |
| --------- | ------------------- |
| Placement | Microsoft Hiring    |
| Result    | End Semester Result |
| Event     | Tech Fest           |

Priority Order:

1. Microsoft Hiring
2. End Semester Result
3. Tech Fest

---

## Approach

1. Fetch notifications from API.
2. Assign weights.
3. Sort by priority.
4. Display Top 10 notifications.

---

# Stage 7 - Frontend Application

## Technology Stack

* React
* React Router
* Axios
* CSS

---

## Features

### All Notifications Page

Displays:

* Notification Type
* Notification Message
* Timestamp

---

### Priority Notifications Page

Displays:

* Top N notifications
* Priority sorted notifications
* Filter by notification type

---

### Notification Filter

Supported Filters:

* Placement
* Result
* Event

---

### New vs Viewed Notifications

New notifications display a **NEW** badge.

Viewed notifications are stored using Local Storage.

---

## Frontend Flow

```text
Student
   |
   v
React Application
   |
   v
Backend API
   |
   v
Notification Service
```

---

## Responsive Design

Supports:

* Desktop View
* Mobile View

---

# Conclusion

The notification platform provides:

* Notification Management
* Read/Unread Tracking
* Notification Filtering
* Real-Time Notifications
* Priority Notifications
* Scalable Architecture
* Optimized Database Queries
* Responsive Frontend Experience
![alt text](<Screenshot 2026-06-10 133827.png>) ![alt text](<Screenshot 2026-06-10 134021.png>) ![alt text](<Screenshot 2026-06-10 134200.png>) ![alt text](<Screenshot 2026-06-10 134230.png>) ![alt text](<Screenshot 2026-06-10 134242.png>) ![alt text](<Screenshot 2026-06-10 134253.png>)