import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigationbar from "../components/Navigationbar"; // ⭐ ADDED
import "bootstrap/dist/css/bootstrap.min.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminKey, setAdminKey] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const ADMIN_CREDENTIALS = {
    email: "admin@udaan.org",
    password: "admin123",
    adminKey: "UDAAN2024",
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isAdmin) {
      if (
        email === ADMIN_CREDENTIALS.email &&
        password === ADMIN_CREDENTIALS.password &&
        adminKey === ADMIN_CREDENTIALS.adminKey
      ) {
        localStorage.setItem("isAdmin", "true");
        localStorage.setItem("adminEmail", email);
        navigate("/admin-dashboard");
      } else {
        let msg = "Invalid credentials. Please check:\n";
        if (email !== ADMIN_CREDENTIALS.email) msg += "- Email address\n";
        if (password !== ADMIN_CREDENTIALS.password) msg += "- Password\n";
        if (adminKey !== ADMIN_CREDENTIALS.adminKey) msg += "- Admin key";
        alert(msg);
      }
    } else {
      if (email && password) {
        localStorage.setItem("isUser", "true");
        localStorage.setItem("userEmail", email);
        navigate("/");
        alert("Login successful!");
      } else {
        alert("Please enter your email and password.");
      }
    }
  };

  const renderAdminHelp = () => (
    <div className="admin-help text-muted mb-3">
      <small>
        <strong>Admin Login Details:</strong><br />
        Email: admin@udaan.org<br />
        Password: admin123<br />
        Admin Key: UDAAN2024
      </small>
    </div>
  );

  return (
    <>
      {/* ⭐ ADDED NAVIGATION BAR LIKE SIGNUP */}
      <Navigationbar />

      {/* ⭐ INTERNAL CSS */}
      <style>
        {`
         body {
  margin: 0;
  padding: 0;
  background: linear-gradient(
    to bottom right,
    #e8f1ff, 
    #f7faff
  );
  backdrop-filter: blur(6px);
}

.page-bg {
  min-height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 40px;

  /* Soft blue tint so white container is visible */
  background: rgba(232, 241, 255, 0.45);
  backdrop-filter: blur(12px);
}


          .login-container {
            width: 100%;
            max-width: 420px;
            background: rgba(255, 255, 255, 0.35);
            backdrop-filter: blur(20px);
            padding: 35px 30px;
            border-radius: 20px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.08);
            animation: fadeIn 0.6s ease-in-out;
            border: 1px solid rgba(255,255,255,0.45);
          }

          .title {
            font-weight: 700;
            color: #333;
          }

          .form-control {
            border-radius: 12px;
            padding: 12px;
            background: rgba(255,255,255,0.8);
            border: 1px solid #ddd;
          }

          .form-control:focus {
            box-shadow: 0 0 0 2px rgba(0,123,255,0.2);
            border-color: #80bdff;
            background: #fff;
          }

          .admin-help {
            background: rgba(255, 255, 255, 0.5);
            padding: 12px;
            border-radius: 10px;
            border-left: 4px solid #ffc107;
          }

          .btn-custom {
            border-radius: 12px;
            padding: 12px;
            font-weight: 600;
            font-size: 16px;
            transition: 0.3s;
          }

          .btn-custom:hover {
            transform: translateY(-3px);
            box-shadow: 0 7px 12px rgba(0,0,0,0.15);
          }

          .show-btn {
            border-radius: 10px;
            border: 1px solid #ccc;
            padding: 10px 14px;
            background: white;
            font-weight: 600;
          }

          .show-btn:hover {
            background: #f1f1f1;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      {/* PAGE */}
      <div className="page-bg">
        {/* LOGIN BOX */}
        <div className="login-container">
          <h3 className="text-center mb-4 title">Login</h3>

          <form onSubmit={handleSubmit}>
            {/* ADMIN CHECKBOX */}
            <div className="mb-3 form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="isAdmin"
                checked={isAdmin}
                onChange={(e) => {
                  setIsAdmin(e.target.checked);
                  setEmail("");
                  setPassword("");
                  setAdminKey("");
                }}
              />
              <label className="form-check-label" htmlFor="isAdmin">
                Login as Admin
              </label>
            </div>

            {isAdmin && renderAdminHelp()}

            {/* EMAIL */}
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="mb-3">
              <label className="form-label">Password</label>
              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="show-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* ADMIN KEY */}
            {isAdmin && (
              <div className="mb-3">
                <label className="form-label">Admin Key</label>
                <input
                  type="password"
                  className="form-control"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  required
                  placeholder="Enter admin key"
                />
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              className={`btn btn-custom w-100 ${
                isAdmin ? "btn-danger" : "btn-primary"
              }`}
            >
              {isAdmin ? "Admin Login" : "User Login"}
            </button>
          </form>

          <hr className="mt-4 mb-3" />

          <div className="text-center">
            <p className="mb-2">Don't have an account?</p>
            <button
              onClick={() => navigate("/signup")}
              className="btn btn-light btn-custom w-100"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
