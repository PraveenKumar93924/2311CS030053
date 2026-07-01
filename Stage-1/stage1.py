import requests
from datetime import datetime

API_URL = "http://4.224.186.213/evaluation-service/notifications"

TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzExY3MwMzAwNTNAbWFsbGFyZWRkeXVuaXZlcnNpdHkuYWMuaW4iLCJleHAiOjE3ODI4ODgyMDQsImlhdCI6MTc4Mjg4NzMwNCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjBmYmIzNGM3LWUzZjQtNGY4Zi05MjkwLTU0ZTIzMTBjZDczMSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImJhbmRpIHByYXZlZW4ga3VtYXIiLCJzdWIiOiJkZDY4ODg5Zi1iZGEwLTRmZTMtYmVkOS00MzQ4NjAwYjIwYjgifSwiZW1haWwiOiIyMzExY3MwMzAwNTNAbWFsbGFyZWRkeXVuaXZlcnNpdHkuYWMuaW4iLCJuYW1lIjoiYmFuZGkgcHJhdmVlbiBrdW1hciIsInJvbGxObyI6IjIzMTFjczAzMDA1MyIsImFjY2Vzc0NvZGUiOiJ4cFFkZGQiLCJjbGllbnRJRCI6ImRkNjg4ODlmLWJkYTAtNGZlMy1iZWQ5LTQzNDg2MDBiMjBiOCIsImNsaWVudFNlY3JldCI6IkJEQUtTc3prRXlRakF3ZVIifQ.HyS3SHEmMvDV11xiQaFw4-dCrFYA3Hq95cGSs8zgoMI"

TOP_N = 10

WEIGHTS = {
    "Placement": 3,
    "Result": 2,
    "Event": 1
}

headers = {
    "Authorization": f"Bearer {TOKEN}",
    "Accept": "application/json"
}

response = requests.get(API_URL, headers=headers)

if response.status_code != 200:
    print("API Error:", response.status_code)
    print(response.text)
    exit()

notifications = response.json()["notifications"]

notifications.sort(
    key=lambda n: (
        WEIGHTS[n["Type"]],
        datetime.strptime(n["Timestamp"], "%Y-%m-%d %H:%M:%S")
    ),
    reverse=True
)

top_notifications = notifications[:TOP_N]

print("=" * 80)
print(f"{'TYPE':<12}{'MESSAGE':<40}{'TIMESTAMP'}")
print("=" * 80)

for n in top_notifications:
    print(
        f"{n['Type']:<12}"
        f"{n['Message']:<40}"
        f"{n['Timestamp']}"
    )