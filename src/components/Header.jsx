import { useSection } from "../state/useSection";
import "react-tooltip/dist/react-tooltip.css";

export default function Header() {
  const { next } = useSection();

  const links = [
    { label: "About", index: 0 },
    { label: "Experience", index: 1 },
    { label: "Skills", index: 2 },
    { label: "Projects", index: 3 },
  ];

  return (
    <header style={header}>
      <nav style={nav}>
        {links.map((l) => (
          <button key={l.index} onClick={() => next(l.index)} style={navLink}>
            {l.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
const header = {
  position: "fixed",
  top: 0,
  width: "100%",
  padding: "0.75rem 1.5rem",
  backdropFilter: "blur(10px)",
  background: "rgba(2,6,23,0.6)",
  zIndex: 10,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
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
