import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import "bootstrap/dist/css/bootstrap.min.css";

function Navigationbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isAdmin, setIsAdmin] = useState(false);
  const [isUser, setIsUser] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const handleAboutClick = () => {
    if (location.pathname !== "/") navigate("/?scrollTo=about");
  };

  const handleContactClick = () => {
    if (location.pathname !== "/") navigate("/?scrollTo=contact");
  };

  useEffect(() => {
    const adminFlag = localStorage.getItem("isAdmin") === "true";
    const userFlag = localStorage.getItem("isUser") === "true";

    setIsAdmin(adminFlag);
    setIsUser(userFlag);
    setAdminEmail(localStorage.getItem("adminEmail") || "");
    setUserEmail(localStorage.getItem("userEmail") || "");

    if (location.pathname === "/" && location.search) {
      const section =
        location.search === "?scrollTo=about"
          ? "about-section"
          : location.search === "?scrollTo=contact"
          ? "contact-section"
          : null;

      if (section) {
        const element = document.getElementById(section);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      <style>{`
        /* 🌿 NAVBAR WITH PROPER CONTRAST BACKGROUND */
        header {
          width: 100%;
          background: #e8f5e9;   /* Soft green contrast */
          padding: 14px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #c8e6c9;
          position: sticky;
          top: 0;
          z-index: 999;
        }

        .logo-title {
          font-size: 26px;
          font-weight: 700;
          color: #14532d;
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* ⭐ Modern White Buttons */
        .navbar-btn {
          padding: 10px 18px;
          background: white;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          color: #374151;
          font-weight: 500;
          cursor: pointer;
          transition: 0.25s;
        }

        .navbar-btn:hover {
          background: #f1f5f9;
          transform: translateY(-2px);
        }

        /* Logout Button */
        .logout-btn {
          background: #ef4444 !important;
          border: none !important;
          color: white !important;
          font-weight: 600;
        }

        .logout-btn:hover {
          background: #dc2626 !important;
        }

        .user-text {
          color: #065f46;
          font-weight: 600;
        }

        /* Dropdown with white background */
        .dropdown-menu {
          background: white;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          padding: 10px;
        }

        .dropdown-item {
          padding: 10px 14px;
          color: #374151;
          border-radius: 8px;
        }

        .dropdown-item:hover {
          background: #f3f4f6;
        }

        .dropdown-toggle {
          border-radius: 10px !important;
        }
      `}</style>

      <header>
        <div className="logo-title"> UDAAN NGO</div>

        <nav className="nav-right">

          {(isAdmin || isUser) && (
            <div className="user-text">
              {isAdmin ? `👑 ${adminEmail}` : `👤 ${userEmail}`}
            </div>
          )}

          <button className="navbar-btn" onClick={() => navigate("/")}>
            Home
          </button>

          <button className="navbar-btn" onClick={handleAboutClick}>
            About
          </button>

          {/* OUR WORK */}
          <div className="dropdown">
            <button className="navbar-btn dropdown-toggle" data-bs-toggle="dropdown">
              Our Work
            </button>
            <ul className="dropdown-menu">
              <li><Link className="dropdown-item" to="/education">Education</Link></li>
              <li><Link className="dropdown-item" to="/health">Health</Link></li>
              <li><Link className="dropdown-item" to="/disaster">Disaster Response</Link></li>
              <li><Link className="dropdown-item" to="/women">Women Empowerment</Link></li>
            </ul>
          </div>

          {/* CAMPAIGNS */}
          <div className="dropdown">
            <button className="navbar-btn dropdown-toggle" data-bs-toggle="dropdown">
              Campaigns
            </button>
            <ul className="dropdown-menu">
              <li><Link className="dropdown-item" to="/shiksha">Shiksha Na Ruke</Link></li>
              <li><Link className="dropdown-item" to="/healthcannotwait">Health Cannot Wait</Link></li>
              <li><Link className="dropdown-item" to="/DisasterResponse">Disaster Response</Link></li>
              <li><Link className="dropdown-item" to="/SheCanFly">She Can Fly</Link></li>
            </ul>
          </div>

          <button className="navbar-btn" onClick={handleContactClick}>
            Contact
          </button>

          <button className="navbar-btn" onClick={() => navigate("/donate")}>
            Donate
          </button>

          {isAdmin || isUser ? (
            <button className="navbar-btn logout-btn" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button className="navbar-btn" onClick={() => navigate("/login")}>
              Login
            </button>
          )}
        </nav>
      </header>
    </>
  );
}

export default Navigationbar;
