import { useEffect, useState } from "react";
import { getReportSummary } from "../services/reportService";

function Reports() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const data = await getReportSummary();
      setReport(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!report) {
    return (
      <div className="container py-4">
        <h3>Loading Reports...</h3>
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
          📑 Reports Dashboard
        </h2>

        <p className="mb-0">
          View platform reports and activity summary.
        </p>
      </div>

      {/* Report Cards */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center">
            <div className="card-body">
              <h5>👥 Total Users</h5>
              <h1>{report.users}</h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center">
            <div className="card-body">
              <h5>📄 Total Documents</h5>
              <h1>{report.documents}</h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center">
            <div className="card-body">
              <h5>💬 Total Conversations</h5>
              <h1>{report.conversations}</h1>
            </div>
          </div>
        </div>

      </div>

      {/* Report Summary */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">

          <h4>
            📋 Report Summary
          </h4>

          <p>
            The platform is running normally and all
            major services are available.
          </p>

          <ul>
            <li>✅ User activity tracking enabled</li>
            <li>✅ Document management active</li>
            <li>✅ AI Assistant responding normally</li>
            <li>✅ Analytics reports generated</li>
          </ul>

        </div>
      </div>

      {/* Generated Reports */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">

          <h4>
            📊 Available Reports
          </h4>

          <div className="row">

            <div className="col-md-4 mb-3">
              <div
                className="p-3"
                style={{
                  background: "#f8f5ff",
                  borderRadius: "15px",
                }}
              >
                👥 User Report
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div
                className="p-3"
                style={{
                  background: "#f8f5ff",
                  borderRadius: "15px",
                }}
              >
                📄 Document Report
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div
                className="p-3"
                style={{
                  background: "#f8f5ff",
                  borderRadius: "15px",
                }}
              >
                🤖 AI Usage Report
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}

export default Reports;