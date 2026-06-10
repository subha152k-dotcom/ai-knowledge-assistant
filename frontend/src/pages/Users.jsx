import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredUsers = users.filter((user) =>
    user.username
      .toLowerCase()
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
          👥 User Management
        </h2>

        <p className="mb-0">
          Manage and monitor all registered users.
        </p>
      </div>

      {/* Stats */}
      <div className="row mb-4">

        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <h5>Total Users</h5>
              <h1>{users.length}</h1>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <h5>Active Users</h5>
              <h1>{users.length}</h1>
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
            placeholder="🔍 Search User..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>
      </div>

      {/* Users Table */}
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
                <th>Username</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>

              {filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan="3"
                    className="text-center"
                  >
                    No Users Found
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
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
            📋 User Summary
          </h4>

          <p>
            Total Registered Users :
            <strong>
              {" "}
              {users.length}
            </strong>
          </p>

          <p className="mb-0">
            User management system is
            active and functioning normally.
          </p>

        </div>
      </div>

    </div>
  );
}

export default Users;