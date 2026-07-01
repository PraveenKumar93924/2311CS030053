# Notification System Design

## Objective

Display Top N unread notifications based on:

1. Priority Type
2. Recency

Priority Order

Placement > Result > Event

Weights

Placement = 3

Result = 2

Event = 1

---

## Algorithm

1. Fetch notifications from API.

2. Assign weight based on notification type.

3. Calculate age of notification.

4. Priority Score

Priority Score = Weight × 100000 − Age_in_seconds

5. Sort notifications by priority score.

6. Return first N notifications.

Complexity

Fetching:
O(n)

Priority Calculation:
O(n)

Sorting:
O(n log n)

Top N:
O(n log n)

---

## Handling New Notifications Efficiently

Instead of sorting the entire list every time,

Maintain a **Min Heap** of size N.

Algorithm

For every incoming notification

1. Calculate priority.

2. If heap size < N

   Insert.

3. Else

   Compare with heap root.

   If larger priority

   Remove root

   Insert new notification.

Time Complexity

Insertion

O(log N)

Memory

O(N)

This is much faster than sorting every notification repeatedly.