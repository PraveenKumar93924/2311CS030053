import { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import { getNotifications } from "../api";
import NotificationCard from "../components/NotificationCard";

const WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function PriorityNotifications() {
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = async () => {
    const data = await getNotifications(1, 10, "");

    console.log("API DATA:", data);

    if (!data || data.length === 0) return;

    data.sort((a, b) => {
      if (WEIGHTS[a.Type] !== WEIGHTS[b.Type]) {
        return WEIGHTS[b.Type] - WEIGHTS[a.Type];
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    setNotifications(data);
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const isViewed = (id) => {
    const viewed =
        JSON.parse(localStorage.getItem("viewed")) || [];
    return viewed.includes(id);
};

const markViewed = (id) => {
    let viewed =
        JSON.parse(localStorage.getItem("viewed")) || [];

    if (!viewed.includes(id)) {
        viewed.push(id);
        localStorage.setItem(
            "viewed",
            JSON.stringify(viewed)
        );
    }

    loadNotifications();
};

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Priority Notifications
      </Typography>

      {notifications.map((notification) => (
        <NotificationCard
    key={notification.ID}
    notification={notification}
    viewed={isViewed(notification.ID)}
    onClick={() => markViewed(notification.ID)}
/>
      ))}
    </Container>
  );
}

export default PriorityNotifications;