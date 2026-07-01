# Stage 1 - Notification Prioritization System

## Description

This project fetches notifications from the provided API, prioritizes them based on notification type and recency, and displays the top 10 notifications.

Priority Order:

- Placement
- Result
- Event

If two notifications have the same priority, the most recent notification is displayed first.

---

## Requirements

- Python 3.x
- requests library

Install the dependency:

```bash
pip install requests
```

---

## Project Structure

```
Stage-1/
│── stage1.py
│── Notification_System_Design.md
│── requirements.txt
│── README.md
│── output.png
```

---

## Configuration

Open `stage1.py` and replace the token with your latest access token.

```python
TOKEN = "YOUR_ACCESS_TOKEN"
```

---

## Run

```bash
python stage1.py
```

---

## Output

The program displays the top 10 notifications sorted by:

1. Notification Priority
2. Latest Timestamp

Example:

```
TYPE         MESSAGE                                  TIMESTAMP
---------------------------------------------------------------------------
Placement    Microsoft Corporation hiring             2026-07-01 02:54:47
Placement    Meta Platforms Inc. hiring               2026-06-30 13:58:28
Result       project-review                           2026-07-01 05:54:30
...
```

---

## Sorting Logic

The notifications are sorted using:

- Priority:
  - Placement = 3
  - Result = 2
  - Event = 1

- Timestamp:
  - Newest notification first

Only the first 10 notifications are displayed.

---

## Author

**Name:** Bandi Praveen Kumar

**Roll No:** 2311CS030053