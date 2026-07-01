import {
  Card,
  CardContent,
  Typography,
  Chip,
} from "@mui/material";

function NotificationCard({ notification, viewed, onClick }) {
  return (
    <Card
      onClick={onClick}
      sx={{
        mb: 2,
        cursor: "pointer",
        borderLeft: `6px solid ${
          notification.Type === "Placement"
            ? "#2e7d32"
            : notification.Type === "Result"
            ? "#1976d2"
            : "#ed6c02"
        }`,
      }}
    >
      <CardContent>
        <Typography variant="h6">
          {notification.Message}
        </Typography>

        <Typography color="text.secondary">
          {notification.Timestamp}
        </Typography>

        <br />

        <Chip
          label={notification.Type}
          color={
            notification.Type === "Placement"
              ? "success"
              : notification.Type === "Result"
              ? "primary"
              : "warning"
          }
        />

        <Chip
          label={viewed ? "Viewed" : "New"}
          color={viewed ? "default" : "error"}
          sx={{ ml: 2 }}
        />
      </CardContent>
    </Card>
  );
}

export default NotificationCard;