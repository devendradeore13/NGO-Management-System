import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function VolunteerForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const campaign = location.state?.campaign || "General";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    interests: [],
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let newInterests = [...formData.interests];
      if (checked) newInterests.push(value);
      else newInterests = newInterests.filter((i) => i !== value);

      setFormData((prev) => ({ ...prev, interests: newInterests }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      interests: formData.interests.join(","),
      campaign: campaign,
    };

    try {
      const res = await fetch("http://localhost:8080/api/fillApplicationForm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert("✅ Thank you for applying! We will contact you soon.");

        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          address: "",
          city: "",
          state: "",
          pincode: "",
          interests: [],
        });

        navigate("/");
      } else {
        alert("⚠️ Error submitting form. Please try again.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("❌ Something went wrong while submitting.");
    }
  };

  return (
    <>
      {/* ⭐ INTERNAL CSS : Same as Login + Signup UI */}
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

          .form-page-wrapper {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            padding-top: 60px;
          }

          .glass-card {
            background: rgba(255, 255, 255, 0.75);
            border-radius: 18px;
            padding: 35px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.45);
            backdrop-filter: blur(10px);
            animation: fadeIn 0.6s ease-in-out;
          }

          .form-control {
            border-radius: 12px;
            padding: 12px;
            background: rgba(255,255,255,0.85);
            border: 1px solid #dcdcdc;
            transition: 0.25s;
          }

          .form-control:focus {
            background: #fff;
            border-color: #3a86ff;
            box-shadow: 0 0 0 3px rgba(58, 134, 255, 0.25);
          }

          .btn-main {
            background: #1c1c1c;
            color: white;
            border-radius: 12px;
            padding: 12px;
            font-weight: 600;
            width: 100%;
            transition: 0.3s;
            font-size: 17px;
            margin-top: 10px;
          }

          .btn-main:hover {
            transform: translateY(-3px);
            box-shadow: 0 7px 15px rgba(0,0,0,0.2);
          }

          .btn-secondary-custom {
            border-radius: 12px;
            padding: 12px;
            width: 100%;
            margin-top: 10px;
            font-weight: 600;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      {/* ⭐ Main Form */}
      <div className="container form-page-wrapper">
        <div className="col-md-8">
          <div className="glass-card">
            <h2 className="text-center mb-3 fw-bold">Volunteer Application Form</h2>
            <h5 className="text-center mb-4">Campaign: {campaign}</h5>

            <form onSubmit={handleSubmit}>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">First Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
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
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea
                  className="form-control"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    className="form-control"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label">State</label>
                  <input
                    type="text"
                    className="form-control"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label">Pincode</label>
                  <input
                    type="text"
                    className="form-control"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Interests */}
              <div className="mb-3">
                <label className="form-label d-block">Areas of Interest</label>

                <div className="form-check form-check-inline">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    value="education"
                    onChange={handleChange}
                  />
                  <label className="form-check-label">Education</label>
                </div>

                <div className="form-check form-check-inline">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    value="health"
                    onChange={handleChange}
                  />
                  <label className="form-check-label">Health</label>
                </div>

                <div className="form-check form-check-inline">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    value="disaster"
                    onChange={handleChange}
                  />
                  <label className="form-check-label">Disaster Relief</label>
                </div>
              </div>

              <button type="submit" className="btn-main">Submit Application</button>
              <button
                type="button"
                className="btn btn-outline-secondary btn-secondary-custom"
                onClick={() => navigate(-1)}
              >
                Go Back
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default VolunteerForm;
