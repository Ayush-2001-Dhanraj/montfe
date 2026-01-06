import { useSection } from "../state/useSection";
import { useAuth } from "../state/AuthContext";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

export default function Header({ onOpenModal }) {
  const { next } = useSection();
  const { user, logout } = useAuth();

  const links = [
    { label: "About", index: 0 },
    { label: "Experience", index: 1 },
    { label: "Skills", index: 2 },
    { label: "Projects", index: 3 },
  ];

  return (
    <header style={header}>
      {user && (
        <div>
          <span style={userBadge} data-tooltip-id="user-tip">
            {user.email.split("@")[0]}
          </span>

          <button onClick={logout} style={logoutBtn}>
            Logout
          </button>
        </div>
      )}

      {!user && (
        <div>
          <span
            style={{ ...userBadge, opacity: 0.7 }}
            data-tooltip-id="guest-tip"
          >
            Guest
          </span>

          <button onClick={onOpenModal} style={logoutBtn}>
            Login
          </button>
        </div>
      )}

      <nav style={nav}>
        {links.map((l) => (
          <button key={l.index} onClick={() => next(l.index)} style={navLink}>
            {l.label}
          </button>
        ))}
      </nav>

      {/* Tooltips */}
      <Tooltip id="user-tip">Logged in as {user?.email}</Tooltip>

      <Tooltip id="guest-tip">You are browsing without an account</Tooltip>
    </header>
  );
}
const header = {
  position: "fixed",
  top: 0,
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0.75rem 1.5rem",
  backdropFilter: "blur(10px)",
  background: "rgba(2,6,23,0.6)",
  zIndex: 10,
};

const nav = {
  display: "flex",
  gap: "1.25rem",
};

const navLink = {
  background: "transparent",
  border: "none",
  color: "#e5e7eb",
  fontSize: "14px",
  cursor: "pointer",
  opacity: 0.85,
};

const userBadge = {
  fontSize: "12px",
  padding: "4px 10px",
  borderRadius: "999px",
  background: "#1e293b",
  cursor: "default",
  color: "#e5e7eb",
};

const logoutBtn = {
  background: "transparent",
  border: "1px solid #475569",
  color: "#e5e7eb",
  padding: "4px 10px",
  borderRadius: "999px",
  fontSize: "12px",
  cursor: "pointer",
};
