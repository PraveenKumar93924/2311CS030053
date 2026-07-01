# Notification App - Stage 2

## Overview

This project is a React-based Notification Management System that fetches notifications from the provided API and displays them in a user-friendly interface using Material UI.

The application prioritizes notifications based on their type and timestamp while allowing users to filter notifications, navigate using pagination, and distinguish between new and viewed notifications.

---

## Features

- Fetch notifications from the provided API
- Display all notifications
- Display top priority notifications
- Filter notifications by type
- Pagination support
- Mark notifications as Viewed/New
- Logging middleware for API requests and errors
- Responsive Material UI interface

---

## Technologies Used

- React
- Vite
- Material UI
- Axios
- React Router DOM
- Local Storage

---

## Project Structure

```
notification-app-fe/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── NotificationCard.jsx
│   │
│   ├── pages/
│   │   ├── AllNotifications.jsx
│   │   └── PriorityNotifications.jsx
│   │
│   ├── api.js
│   ├── logger.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── README.md
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project directory

```bash
cd notification-app-fe
```

Install dependencies

```bash
npm install
```

Install required packages

```bash
npm install axios
npm install react-router-dom
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material
```

---

## Configuration

Open **src/api.js** and replace the access token with your latest Bearer token.

```javascript
const TOKEN = "YOUR_ACCESS_TOKEN";
```

---

## Run the Project

```bash
npm run dev
```

Open the browser:

```
http://localhost:5173
```

---

## Notification Priority

Notifications are sorted using the following priority:

1. Placement
2. Result
3. Event

If two notifications have the same priority, the most recent notification is displayed first.

---

## Viewed Notifications

A notification is marked as **Viewed** when the user clicks on it.

Viewed notification IDs are stored in the browser's Local Storage.

---

## Logging

The application logs:

- API requests
- Successful API responses
- Errors

using a lightweight logging utility.

---

## Author

**Name:** Bandi Praveen Kumar

**Roll Number:** 2311CS030053