import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboardService";

function Dashboard() {
  const [stats, setStats] = useState({
    total_users: 0,
    total_documents: 0,
    total_conversations: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container py-4">

      {/* Welcome Banner */}
      <div
        className="mb-4 p-4"
        style={{
          background: "#8e63e6",
          borderRadius: "20px",
          color: "white",
        }}
      >
        <h2 className="mb-2 text-white">
          Welcome Back 👋
        </h2>

        <p className="mb-3">
          Great to see you again.
        </p>

        <blockquote
          style={{
            fontStyle: "italic",
            marginBottom: "0px",
          }}
        >
          "Success is the sum of small efforts,
          repeated day in and day out."
        </blockquote>
      </div>

      {/* Today's Workspace */}
      <div className="card mb-4">
        <div className="card-body">

          <h4>Today's Workspace</h4>

          <p className="text-muted">
            Manage your complete AI Knowledge
            Assistant platform from one place.
          </p>

          <div className="row">

            <div className="col-md-3">
              ✅ Upload Documents
            </div>

            <div className="col-md-3">
              ✅ Chat with AI
            </div>

            <div className="col-md-3">
              ✅ View Analytics
            </div>

            <div className="col-md-3">
              ✅ Manage Reports
            </div>

          </div>

        </div>
      </div>

      {/* Statistics */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card text-center h-100">
            <div className="card-body">
              <h5>📄 Total Documents</h5>
              <h1>{stats.total_documents}</h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center h-100">
            <div className="card-body">
              <h5>💬 Total Conversations</h5>
              <h1>{stats.total_conversations}</h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center h-100">
            <div className="card-body">
              <h5>👥 Total Users</h5>
              <h1>{stats.total_users}</h1>
            </div>
          </div>
        </div>

      </div>

     <div className="row g-4 mb-4">

  {/* Recent Activity */}
  <div className="col-md-8">
    <div className="card h-100">
      <div className="card-body">

        <h4 className="mb-4">
          📌 Recent Activity
        </h4>

        <p>📄 Documents uploaded successfully</p>

        <p>🤖 AI Chat service active</p>

        <p>📊 Analytics dashboard available</p>

        <p>👥 User management enabled</p>

      </div>
    </div>
  </div>

  {/* System Status */}
  <div className="col-md-4">
    <div className="card h-100">
      <div className="card-body">

        <h4 className="mb-4">
          ⚡ System Status
        </h4>

        <p>🟢 Backend Server Online</p>

        <p>🟢 Database Connected</p>

        <p>🟢 AI Assistant Active</p>

      </div>
    </div>
  </div>

</div>

      {/* Footer */}
      <footer className="text-center mt-5">
        <hr />

        <p className="text-muted mb-1">
          © 2026 AI Knowledge Assistant
        </p>

        <p className="text-muted">
          Built with React + FastAPI
        </p>
      </footer>

    </div>
  );
}

export default Dashboard;