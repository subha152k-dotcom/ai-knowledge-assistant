function ChangePassword() {
  return (
    <div className="container py-4">

      <h1>🔒 Change Password</h1>

      <div className="card">
        <div className="card-body">

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Current Password"
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="New Password"
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Confirm Password"
          />

          <button className="btn btn-primary">
            Update Password
          </button>

        </div>
      </div>

    </div>
  );
}

export default ChangePassword;