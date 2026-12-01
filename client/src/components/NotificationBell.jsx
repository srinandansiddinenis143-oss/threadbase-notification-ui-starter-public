import { useEffect, useRef, useState } from "react";
import { useNotifications } from "../context/NotificationContext.jsx";
import NotificationDropdown from "./NotificationDropdown.jsx";

export default function NotificationBell() {
  const { unreadCount } = useNotifications().state;
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    function handleMouseDown(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [open]);

  return (
    <div ref={containerRef} style={{ position: "relative" }}>
      <button
        style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.3rem", color: "#fff" }}
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        🔔
      </button>
      {unreadCount > 0 && (
        <span
          style={{
            position: "absolute", top: -4, right: -6, background: "#e11d48", color: "#fff",
            borderRadius: 999, fontSize: "0.7rem", padding: "1px 5px", fontWeight: 700,
            pointerEvents: "none",
          }}
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
      {open && <NotificationDropdown onClose={() => setOpen(false)} />}
    </div>
  );
}
