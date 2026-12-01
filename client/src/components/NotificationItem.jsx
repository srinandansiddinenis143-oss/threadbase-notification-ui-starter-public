import { useNotifications } from "../context/NotificationContext.jsx";
import apiClient from "../services/apiClient.js";

export default function NotificationItem({ notification }) {
  const { dispatch } = useNotifications();
  const { id, message, isRead, createdAt } = notification;

  async function handleClick() {
    if (isRead) return;
    // Optimistic update: the badge drops before the API responds.
    dispatch({ type: "MARK_READ", payload: id });
    try {
      await apiClient.patch(`/api/notifications/${id}/read`);
    } catch (err) {
      console.error("[NotificationItem] mark-read error:", err);
    }
  }

  return (
    <li
      onClick={handleClick}
      style={{
        padding: "0.6rem 0.8rem", borderBottom: "1px solid #f0f0f0", cursor: isRead ? "default" : "pointer",
        background: isRead ? "#fff" : "#eef4ff", fontWeight: isRead ? 400 : 600,
      }}
    >
      <div>{message}</div>
      {createdAt && (
        <small style={{ color: "#888", fontWeight: 400 }}>{new Date(createdAt).toLocaleString()}</small>
      )}
    </li>
  );
}
