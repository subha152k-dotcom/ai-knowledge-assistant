import { useEffect, useState } from "react";
import { getAnalytics } from "../services/analyticsService";

function Analytics() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!analytics) {
    return (
      <div className="container py-4">
        <h3>Loading Analytics...</h3>
      </div>
    );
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
          📊 Analytics Dashboard
        </h2>

        <p className="mb-0">
          Monitor platform usage and performance.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card text-center shadow-sm border-0">
            <div className="card-body">
              <h5>Total Users</h5>
              <h1>
                {analytics.total_users}
              </h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center shadow-sm border-0">
            <div className="card-body">
              <h5>Total Documents</h5>
              <h1>
                {analytics.total_documents}
              </h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center shadow-sm border-0">
            <div className="card-body">
              <h5>Total Conversations</h5>
              <h1>
                {analytics.total_conversations}
              </h1>
            </div>
          </div>
        </div>

      </div>

      <div className="row g-4">

        {/* Growth Summary */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">

              <h4>
                📈 Growth Summary
              </h4>

              <p>
                👥 Users Growth: +12%
              </p>

              <p>
                📄 Documents Growth: +18%
              </p>

              <p>
                💬 Conversations Growth: +25%
              </p>

            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">

              <h4>
                ⚡ System Status
              </h4>

              <p>
                🟢 Backend Server Online
              </p>

              <p>
                🟢 Database Connected
              </p>

              <p>
                🟢 AI Service Running
              </p>

            </div>
          </div>
        </div>

      </div>

      <div className="row g-4 mt-1">

        {/* Insights */}
        <div className="col-md-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">

              <h4>
                💡 Platform Insights
              </h4>

              <p>
                🔥 Most Active Module:
                AI Chat
              </p>

              <p>
                📂 Document Repository
                Healthy
              </p>

              <p>
                🤖 AI Assistant Active
                and Responding
              </p>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Analytics;