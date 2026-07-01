import axios from "axios";
import { logInfo, logError } from "./logger";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzExY3MwMzAwNTNAbWFsbGFyZWRkeXVuaXZlcnNpdHkuYWMuaW4iLCJleHAiOjE3ODI4OTAzMzYsImlhdCI6MTc4Mjg4OTQzNiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjQxYmM4YzA5LWU3NDctNDc2OS04NGExLWQ1ZTBlZDkyOTBjNiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImJhbmRpIHByYXZlZW4ga3VtYXIiLCJzdWIiOiJkZDY4ODg5Zi1iZGEwLTRmZTMtYmVkOS00MzQ4NjAwYjIwYjgifSwiZW1haWwiOiIyMzExY3MwMzAwNTNAbWFsbGFyZWRkeXVuaXZlcnNpdHkuYWMuaW4iLCJuYW1lIjoiYmFuZGkgcHJhdmVlbiBrdW1hciIsInJvbGxObyI6IjIzMTFjczAzMDA1MyIsImFjY2Vzc0NvZGUiOiJ4cFFkZGQiLCJjbGllbnRJRCI6ImRkNjg4ODlmLWJkYTAtNGZlMy1iZWQ5LTQzNDg2MDBiMjBiOCIsImNsaWVudFNlY3JldCI6IkJEQUtTc3prRXlRakF3ZVIifQ.lpvrgh5pGv8mDDlm4Gpfx3Oq7DNJ4PQfKq-YeBhMY0M";

const api = axios.create({
  baseURL: "http://4.224.186.213/evaluation-service",
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    "Content-Type": "application/json",
  },
});

export const getNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  try {
    logInfo(
      `Fetching notifications | Page: ${page} | Limit: ${limit} | Type: ${
        type || "All"
      }`
    );

    const response = await api.get("/notifications", {
      params: {
        page,
        limit,
        notification_type: type || undefined,
      },
    });

    logInfo("Notifications fetched successfully.");

    return response.data.notifications;
  } catch (error) {
    logError(error.response?.data?.message || error.message);
    return [];
  }
};