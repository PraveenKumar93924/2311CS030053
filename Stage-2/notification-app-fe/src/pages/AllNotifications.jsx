import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Stack,
} from "@mui/material";
import { getNotifications } from "../api";
import NotificationCard from "../components/NotificationCard";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);

  const limit = 10;

  const loadNotifications = async () => {
    const data = await getNotifications(page, limit, type);
    setNotifications(data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadNotifications();
  }, [page, type]);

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
  };

  return (
    <Container sx={{ mt: 4 }}>

      <Typography variant="h4" gutterBottom>
        All Notifications
      </Typography>

      <FormControl sx={{ width: 250, mb: 3 }}>
        <InputLabel>Notification Type</InputLabel>

        <Select
          value={type}
          label="Notification Type"
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </FormControl>

      {notifications.map((notification) => {

        return (
          <NotificationCard
    key={notification.ID}
    notification={notification}
    viewed={isViewed(notification.ID)}
    onClick={() => {
        markViewed(notification.ID);
        loadNotifications();
    }}
/>
        );
      })}

      <Stack
        direction="row"
        spacing={2}
        sx={{ mt: 3 }}
      >
        <Button
          variant="contained"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </Button>

        <Button
          variant="contained"
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </Stack>

    </Container>
  );
}

export default AllNotifications;