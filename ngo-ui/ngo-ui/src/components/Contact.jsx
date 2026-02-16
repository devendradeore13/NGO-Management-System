import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Element } from "react-scroll";

const ContactPage = () => {
  // form state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  // handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/helpdesk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("✅ Message sent successfully!");
        setFormData({ name: "", phone: "", email: "", message: "" });
      } else {
        alert("⚠️ Error sending message. Please try again.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("❌ Something went wrong while sending your message.");
    }
  };

  return (
    <>
      {/* ⭐ INTERNAL CSS (Same Style as Login/Signup) */}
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


          #contact-section {
            padding-top: 40px;
            padding-bottom: 40px;
          }

          .contact-card {
            background: rgba(255, 255, 255, 0.75);
            border-radius: 18px;
            padding: 30px;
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

          .btn-custom-dark {
            background: #1c1c1c;
            color: #fff;
            border-radius: 12px;
            padding: 12px;
            font-weight: 600;
            font-size: 17px;
            margin-top: 10px;
            width: 100%;
            transition: 0.3s;
          }

          .btn-custom-dark:hover {
            transform: translateY(-3px);
            box-shadow: 0 7px 15px rgba(0, 0, 0, 0.2);
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      {/* MAIN CONTACT SECTION */}
      <Element name="contact-section" id="contact-section">
        <div className="container py-5">
          <div className="row">
            {/* LEFT SIDE - CONTACT INFO */}
            <div className="col-md-6">
              <h5 className="fw-bold mt-5">DONATION RELATED QUERIES</h5>

              <p className="fw-semibold mt-3">FOR NEW DONORS</p>
              <p>
                Devendra Deore +91 8652502522 <br />
                <a href="mailto:donation@NGOfoundationindia.org">
                  donation@NGOfoundationindia.org
                </a>
              </p>

              <p className="fw-semibold mt-4">FOR EXISTING DONORS</p>
              <p>
                Himanshu Samrit +91 9967910693 <br />
                <a href="mailto:donorcare@NGOfoundationindia.org">
                  donorcare@NGOfoundationindia.org
                </a>
              </p>

              <p className="fw-semibold mt-4">FOR ALL GENERAL QUERIES</p>
              <p>
                Fameshwari Deshmukh +91 9822686764 <br />
                <a href="mailto:info@NGOfoundationindia.org">
                  info@NGOfoundationindia.org
                </a>
              </p>
            </div>

            {/* RIGHT SIDE - HELPDESK FORM */}
            <div className="col-md-6">
              <div className="contact-card">
                <h4 className="fw-bold">HELPDESK</h4>
                <p>For any grievance, suggestions and queries kindly write to us.</p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">
                      Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Phone <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        name="phone"
                        className="form-control"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Email <span className="text-danger">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Message <span className="text-danger">*</span>
                    </label>
                    <textarea
                      name="message"
                      className="form-control"
                      rows="4"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-custom-dark">
                    SUBMIT
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </Element>
    </>
  );
};

export default ContactPage;
