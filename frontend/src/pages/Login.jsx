import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const data = await loginUser({
        email,
        password,
      });

      if (data.access_token) {
        localStorage.setItem(
          "token",
          data.access_token
        );

        navigate("/dashboard");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f0ff",
      }}
    >
      {/* Navbar */}

      <nav
        className="navbar navbar-expand-lg"
        style={{
          background: "#6f42c1",
        }}
      >
        <div className="container">

          <span
            className="navbar-brand text-white fw-bold"
          >
            🚀 AI Knowledge Assistant
          </span>

          <Link
            to="/register"
            className="btn btn-light"
          >
            Register
          </Link>

        </div>
      </nav>

      {/* Hero Section */}

      <div className="container">

        <div
          className="row align-items-center"
          style={{
            minHeight: "80vh",
          }}
        >

          <div className="col-md-6">

            <h1
              style={{
                color: "#6f42c1",
                fontWeight: "700",
              }}
            >
              Welcome 👋
            </h1>

            <h2>
              AI Knowledge Assistant
            </h2>

            <p
              className="mt-3"
              style={{
                fontSize: "18px",
              }}
            >
              "Knowledge grows when shared.
              AI makes it faster."
            </p>

            <p className="text-muted">
              Upload documents, chat with AI,
              analyze insights and manage
              knowledge efficiently.
            </p>

          </div>

          <div className="col-md-6">

            <div className="card shadow-lg">
              <div className="card-body p-4">

                <h3 className="text-center mb-4">
                  Login
                </h3>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />

                <br />

                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
                />

                <br />

                <button
                  className="btn btn-primary w-100"
                  onClick={handleLogin}
                >
                  Login
                </button>

              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Login;