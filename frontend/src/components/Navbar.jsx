import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm"
      style={{
        background: "#6f42c1",
      }}
    >
      <div className="container-fluid px-4">

        <Link
          className="navbar-brand text-white fw-bold"
          to="/dashboard"
        >
          🚀 AI Knowledge Assistant
        </Link>

        <div
          className="d-flex align-items-center gap-3 ms-auto"
        >

          {/* Search */}
          <input
            type="text"
            className="form-control"
            placeholder="Search..."
            style={{
              width: "220px",
            }}
          />

          {/* Home */}
          <Link
            to="/dashboard"
            className="text-white text-decoration-none fw-semibold"
          >
            🏠 Home
          </Link>

          {/* Notification */}
          <Link
  to="/notifications"
  className="text-white position-relative text-decoration-none"
>
  🔔

  <span
    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
  >
    3
  </span>
</Link>

          {/* Welcome User */}
          <span className="text-white fw-semibold">
            Welcome 👋
          </span>

          {/* Profile Dropdown */}
          <div className="dropdown">

            <button
              className="btn btn-light dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              👤 Account
            </button>

            <ul className="dropdown-menu">

              <li>
                <Link
                  className="dropdown-item"
                  to="/profile"
                >
                  Profile
                </Link>
              </li>

              <li>
                <Link
                  className="dropdown-item"
                  to="/users"
                >
                  Users
                </Link>
              </li>

              <li>
                <Link
                  className="dropdown-item"
                  to="/analytics"
                >
                  Analytics
                </Link>
              </li>

              <li>
                <hr className="dropdown-divider" />
              </li>

              <li>
                <button
                  className="dropdown-item text-danger"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>

            </ul>

          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;