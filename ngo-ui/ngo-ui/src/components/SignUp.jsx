import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function SignUp() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const payload = {
      username: formData.name,
      email: formData.email,
      password: formData.password,
    };

    try {
      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration successful!");
        navigate("/login");
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (err) {
      console.error("Registration error:", err);
      alert("Server error during registration");
    }
  };

  return (
    <>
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
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .signup-container {
            width: 100%;
            max-width: 430px;
            background: rgba(255, 255, 255, 0.35);
            backdrop-filter: blur(20px);
            padding: 35px 30px;
            border-radius: 20px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.08);
            border: 1px solid rgba(255,255,255,0.45);
            animation: fadeIn 0.6s ease-in-out;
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
            border-color: #80bdff;
            box-shadow: 0 0 0 2px rgba(0,123,255,0.2);
            background: #fff;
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

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      {/* Background */}
      <div className="page-bg">
        <div className="signup-container">
          <h3 className="text-center mb-4 title">Sign Up</h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <button className="btn btn-primary btn-custom w-100" type="submit">
              Register
            </button>

            <button
              type="button"
              className="btn btn-light btn-custom w-100 mt-2"
              onClick={() => navigate("/login")}
            >
              Already have an account?
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default SignUp;
