import { useEffect, useState } from "react";
import { getProfile } from "../services/profileService";

function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getProfile();
      setProfile(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!profile) {
    return <h2>Loading...</h2>;
  }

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
          👤 My Profile
        </h2>

        <p className="mb-0">
          View your account information and activity.
        </p>
      </div>

      <div className="row">

        {/* Profile Card */}
        <div className="col-md-4">

          <div className="card border-0 shadow-sm text-center">
            <div className="card-body">

              <div
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  background: "#6f42c1",
                  color: "white",
                  fontSize: "45px",
                  margin: "auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                👤
              </div>

              <h3 className="mt-3">
                {profile.username}
              </h3>

              <p className="text-muted">
                {profile.role}
              </p>

            </div>
          </div>

        </div>

        {/* Details */}
        <div className="col-md-8">

          <div className="card border-0 shadow-sm">
            <div className="card-body">

              <h4 className="mb-4">
                Account Information
              </h4>

              <div className="row mb-3">
                <div className="col-md-4">
                  <strong>Username</strong>
                </div>

                <div className="col-md-8">
                  {profile.username}
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-4">
                  <strong>Email</strong>
                </div>

                <div className="col-md-8">
                  {profile.email}
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-4">
                  <strong>Role</strong>
                </div>

                <div className="col-md-8">
                  {profile.role}
                </div>
              </div>

              <div className="row">
                <div className="col-md-4">
                  <strong>Status</strong>
                </div>

                <div className="col-md-8 text-success">
                  ● Active
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Statistics */}
      <div className="row mt-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <h5>📄 Documents</h5>
              <h2>4</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <h5>🤖 Chats</h5>
              <h2>9</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <h5>🔐 Login Status</h5>
              <h2>Online</h2>
            </div>
          </div>
        </div>

      </div>

      {/* Activity */}
      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body">

          <h4>
            📌 Recent Activity
          </h4>

          <ul className="mt-3">
            <li>Uploaded documents successfully</li>
            <li>Used AI Chat assistant</li>
            <li>Viewed analytics dashboard</li>
            <li>Accessed reports section</li>
          </ul>

        </div>
      </div>

    </div>
  );
}

export default Profile;