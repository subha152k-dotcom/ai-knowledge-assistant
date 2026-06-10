import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menuStyle = (path) => ({
    textDecoration: "none",
    color: "white",
    padding: "12px 15px",
    borderRadius: "12px",
    background:
      location.pathname === path
        ? "#7d56d8"
        : "transparent",
    fontWeight:
      location.pathname === path
        ? "600"
        : "400",
    transition: "0.3s",
  });

  return (
    <div
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "#5b34a3",
        padding: "20px",
        color: "white",
        display: "flex",
        flexDirection: "column",
        boxShadow: "4px 0px 15px rgba(0,0,0,0.1)",
      }}
    >
      {/* Logo */}
      <h3
        className="mb-4"
        style={{
          fontWeight: "700",
        }}
      >
        🚀 Dashboard
      </h3>

      {/* Navigation */}
      <div className="d-flex flex-column gap-2">

        <Link
          to="/dashboard"
          style={menuStyle("/dashboard")}
        >
          📊 Dashboard
        </Link>

        <Link
          to="/documents"
          style={menuStyle("/documents")}
        >
          📄 Documents
        </Link>

        <Link
          to="/chat"
          style={menuStyle("/chat")}
        >
          🤖 AI Chat
        </Link>

        <Link
          to="/analytics"
          style={menuStyle("/analytics")}
        >
          📈 Analytics
        </Link>

        <Link
          to="/reports"
          style={menuStyle("/reports")}
        >
          📑 Reports
        </Link>

        <Link
          to="/users"
          style={menuStyle("/users")}
        >
          👥 Users
        </Link>

        <Link
          to="/audit"
          style={menuStyle("/audit")}
        >
          📋 Audit Logs
        </Link>

        <Link
          to="/profile"
          style={menuStyle("/profile")}
        >
          👤 Profile
        </Link>

        <hr
          style={{
            borderColor:
              "rgba(255,255,255,0.3)",
          }}
        />

        <Link
          to="/settings"
          style={menuStyle("/settings")}
        >
          ⚙️ Settings
        </Link>

        <Link
          to="/help"
          style={menuStyle("/help")}
        >
          ❓ Help
        </Link>

      </div>
    </div>
  );
}

export default Sidebar;