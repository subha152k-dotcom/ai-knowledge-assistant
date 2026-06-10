import { useEffect, useState } from "react";
import { getAuditLogs } from "../services/auditService";

function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const data = await getAuditLogs();
      setLogs(data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredLogs = logs.filter(
    (log) =>
      log.action
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      log.resource
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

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
          📋 Audit Logs Dashboard
        </h2>

        <p className="mb-0">
          Track user activities and system events.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="row mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <h5>Total Logs</h5>
              <h1>{logs.length}</h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <h5>Login Events</h5>
              <h1>
                {
                  logs.filter(
                    (l) => l.action === "LOGIN"
                  ).length
                }
              </h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <h5>Uploads</h5>
              <h1>
                {
                  logs.filter(
                    (l) => l.action === "UPLOAD"
                  ).length
                }
              </h1>
            </div>
          </div>
        </div>

      </div>

      {/* Search */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">

          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search logs..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>
      </div>

      {/* Logs Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">

          <table className="table table-hover align-middle">

            <thead
              style={{
                background: "#6f42c1",
                color: "white",
              }}
            >
              <tr>
                <th>ID</th>
                <th>Action</th>
                <th>User ID</th>
                <th>Resource</th>
              </tr>
            </thead>

            <tbody>

              {filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center"
                  >
                    No Logs Found
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td>{log.id}</td>
                    <td>{log.action}</td>
                    <td>{log.user_id}</td>
                    <td>{log.resource}</td>
                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>
      </div>

      {/* Summary */}
      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body">

          <h4>
            📊 Audit Summary
          </h4>

          <p>
            System activity tracking is enabled.
          </p>

          <ul>
            <li>✅ User login monitoring active</li>
            <li>✅ File upload tracking active</li>
            <li>✅ AI activity logging enabled</li>
            <li>✅ Security audit records available</li>
          </ul>

        </div>
      </div>

    </div>
  );
}

export default AuditLogs;