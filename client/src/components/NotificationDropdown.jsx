import { useNotifications } from "../context/NotificationContext.jsx";
import apiClient from "../services/apiClient.js";
import NotificationItem from "./NotificationItem.jsx";

export default function NotificationDropdown({ onClose }) {
  const { state, dispatch } = useNotifications();
  const { notifications, unreadCount } = state;

  function handleMarkAll() {
    const unread = notifications.filter((n) => !n.isRead);
    // Optimistic: update UI first, then sync each item with the server.
    dispatch({ type: "MARK_ALL_READ" });
    unread.forEach((n) =>
      apiClient.patch(`/api/notifications/${n.id}/read`).catch((err) =>
        console.error("[NotificationDropdown] mark-all error:", err)
      )
    );
  }

  return (
    <div
      role="menu"
      style={{
        position: "absolute", right: 0, top: "2.2rem", width: 320, maxHeight: 400, overflowY: "auto",
        background: "#fff", color: "#111", borderRadius: 8, boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        zIndex: 100,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.6rem 0.8rem", borderBottom: "1px solid #eee" }}>
        <strong>Notifications</strong>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button onClick={handleMarkAll} disabled={unreadCount === 0}>Mark all read</button>
          <button onClick={onClose} aria-label="Close notifications">✕</button>
        </div>
      </div>
      {notifications.length === 0 ? (
        <p style={{ padding: "1rem", margin: 0, color: "#666" }}>No notifications yet.</p>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {notifications.map((n) => (
            <NotificationItem key={n.id} notification={n} />
          ))}
        </ul>
      )}
    </div>
  );
}
