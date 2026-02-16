import React from "react";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <>
            <style>
                {`
                /* MAIN FOOTER WRAPPER */
                .footer-custom {
                    background: #e8f5e9;        /* Soft green */
                    color: black !important;
                    padding-top: 60px !important;
                    padding-bottom: 50px !important;
                    font-family: "Segoe UI", sans-serif;
                }

                /* HEADINGS */
                .footer-custom h5 {
                    font-weight: 700;
                    font-size: 22px;
                    margin-bottom: 20px;
                    color: black !important;
                }

                /* PARAGRAPH TEXT */
                .footer-custom p {
                    font-size: 17px;
                    line-height: 1.6;
                    color: black !important;
                }

                /* LIST ITEMS */
                .footer-custom li {
                    font-size: 17px;
                    margin-bottom: 10px;
                    color: black !important;
                }

                /* LINKS */
                .footer-custom a {
                    color: black !important;
                    font-size: 17px;
                    text-decoration: none;
                    transition: 0.25s ease;
                }

                .footer-custom a:hover {
                    color: #1b1b1b !important;
                    padding-left: 4px;
                }

                /* SOCIAL ICONS */
                .footer-custom i {
                    font-size: 22px;
                    color: black !important;
                    transition: 0.25s ease;
                }

                .footer-custom i:hover {
                    transform: scale(1.15);
                }

                /* HR LINE */
                .footer-custom hr {
                    opacity: 0.3;
                    border-color: #00000044;
                    margin-top: 35px;
                    margin-bottom: 35px;
                }

                /* BOTTOM TEXT */
                .footer-custom .bottom-text {
                    font-size: 16px;
                    color: black !important;
                }
                `}
            </style>

            <footer className="footer-custom mt-5">
                <div className="container">
                    <div className="row g-4">

                        {/* ABOUT SECTION */}
                        <div className="col-lg-3 col-md-6">
                            <h5>UDAAN-NGO</h5>
                            <p>
                                Empowering communities through sustainable development and positive change.
                            </p>
                            <div className="d-flex gap-3 mt-3">
                                <a href="#"><i className="bi bi-facebook"></i></a>
                                <a href="#"><i className="bi bi-twitter"></i></a>
                                <a href="#"><i className="bi bi-instagram"></i></a>
                            </div>
                        </div>

                        {/* OUR WORK */}
                        <div className="col-lg-3 col-md-6">
                            <h5>Our Work</h5>
                            <ul className="list-unstyled">
                                <li><Link to="/education">Education</Link></li>
                                <li><Link to="/health">Health</Link></li>
                                <li><Link to="/disaster">Disaster Response</Link></li>
                                <li><Link to="/women">Women Empowerment</Link></li>
                            </ul>
                        </div>

                        {/* CAMPAIGNS */}
                        <div className="col-lg-3 col-md-6">
                            <h5>Campaigns</h5>
                            <ul className="list-unstyled">
                                <li><Link to="/shiksha">Shiksha Na Ruke</Link></li>
                                <li><Link to="/healthcannotwait">Health Cannot Wait</Link></li>
                                <li><Link to="/">Disaster Response</Link></li>
                                <li><Link to="/">She Can Fly</Link></li>
                            </ul>
                        </div>

                        {/* QUICK LINKS */}
                        <div className="col-lg-3 col-md-6">
                            <h5>Quick Links</h5>
                            <ul className="list-unstyled">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/contact">Contact</Link></li>
                                <li><Link to="/donate">Donate</Link></li>
                                <li><Link to="/volunteer">Volunteer</Link></li>
                            </ul>
                        </div>

                    </div>

                    {/* DIVIDER */}
                    <hr />

                    {/* BOTTOM TEXT */}
                    <div className="row">
                        <div className="col-md-6 text-center text-md-start">
                            <p className="bottom-text mb-0">
                                &copy; 2025 UDAAN-NGO. All rights reserved.
                            </p>
                        </div>

                        <div className="col-md-6 text-center text-md-end">
                            <ul className="list-inline mb-0">
                                <li className="list-inline-item">
                                    <Link to="/privacy">Privacy Policy</Link>
                                </li>
                                <li className="list-inline-item ms-3">
                                    <Link to="/terms">Terms of Use</Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                </div>
            </footer>
        </>
    );
}

export default Footer;
