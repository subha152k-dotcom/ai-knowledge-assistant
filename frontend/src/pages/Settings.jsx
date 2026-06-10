import { Link } from "react-router-dom";

function Settings() {
  return (
    <div className="container py-4">

      {/* Header */}
      <div
        className="mb-4 p-4"
        style={{
          background:
            "linear-gradient(135deg,#6f42c1,#9b7af0)",
          borderRadius: "20px",
          color: "white",
        }}
      >
        <h2 className="text-white">
          ⚙️ Settings
        </h2>

        <p className="mb-0">
          Manage your account preferences,
          security and application settings.
        </p>
      </div>

      {/* Account */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <h4>👤 Account Information</h4>

          <hr />

          <p>
            <strong>Username:</strong> Admin
          </p>

          <p>
            <strong>Email:</strong> admin@gmail.com
          </p>

          <p>
            <strong>Role:</strong> Administrator
          </p>

        </div>
      </div>

      {/* Notifications */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <h4>🔔 Notification Settings</h4>

          <hr />

          <div className="form-check form-switch mb-2">

            <input
              className="form-check-input"
              type="checkbox"
              defaultChecked
            />

            <label className="form-check-label">
              Enable Notifications
            </label>

          </div>

          <div className="form-check form-switch">

            <input
              className="form-check-input"
              type="checkbox"
              defaultChecked
            />

            <label className="form-check-label">
              Email Notifications
            </label>

          </div>

        </div>
      </div>

      {/* Security */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <h4>🔒 Security</h4>

          <hr />

          <Link
            to="/change-password"
            className="btn btn-primary"
          >
            Change Password
          </Link>

        </div>
      </div>

      {/* Language */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <h4>🌐 Language Settings</h4>

          <hr />

          <select className="form-select">
            <option>English</option>
            <option>Tamil</option>
          </select>

        </div>
      </div>

      {/* Timezone */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <h4>🕒 Time Zone</h4>

          <hr />

          <select className="form-select">
            <option>Asia/Kolkata</option>
            <option>UTC</option>
            <option>Europe/London</option>
          </select>

        </div>
      </div>

      {/* Preferences */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <h4>⚡ Preferences</h4>

          <hr />

          <div className="form-check form-switch mb-2">

            <input
              className="form-check-input"
              type="checkbox"
              defaultChecked
            />

            <label className="form-check-label">
              Auto Save Changes
            </label>

          </div>

          <div className="form-check form-switch">

            <input
              className="form-check-input"
              type="checkbox"
              defaultChecked
            />

            <label className="form-check-label">
              Public Profile
            </label>

          </div>

        </div>
      </div>

      {/* Active Session */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <h4>💻 Active Session</h4>

          <hr />

          <p>
            <strong>Last Login:</strong>
            {" "}
            Today 10:30 AM
          </p>

          <p>
            <strong>Device:</strong>
            {" "}
            Windows Desktop
          </p>

          <p>
            <strong>Status:</strong>
            {" "}
            <span className="text-success">
              ● Online
            </span>
          </p>

        </div>
      </div>

      {/* Theme */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <h4>🎨 Theme</h4>

          <hr />

          <p>
            Current Theme:
            {" "}
            <strong>Light Mode</strong>
          </p>

        </div>
      </div>

      {/* Danger Zone */}
      <div className="card border-danger shadow-sm">
        <div className="card-body">

          <h4 className="text-danger">
            🚨 Danger Zone
          </h4>

          <hr />

          <p className="text-muted">
            Permanent actions cannot be undone.
          </p>

          <button
            className="btn btn-outline-danger"
          >
            Delete Account
          </button>

        </div>
      </div>

    </div>
  );
}

export default Settings;