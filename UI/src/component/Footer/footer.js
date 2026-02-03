import { Link } from 'react-router-dom';
import { useState,useEffect } from 'react';

function Footer () {
    const [role, setRole] = useState(localStorage.getItem('role'));
    useEffect(()=>{
        const interval = setInterval(()=>{
            setRole(localStorage.getItem("role"));
        },200);
        
        return () => clearInterval(interval);
    }, []);
    return (
        <>
            {role === "admin" && (
                <div>
                    <footer id="footer" className="footer-area" style={{ padding: "20px 0" }}>
                        <div className="container">
                            <div className="row align-items-center">

                                {/* LEFT */}
                                <div className="col-md-6 col-sm-12">
                                    <p style={{ margin: 0, fontSize: "13px", color: "#bbb" }}>
                                        Admin Panel – Smart Study Planner
                                    </p>
                                </div>

                                {/* RIGHT */}
                                <div className="col-md-6 col-sm-12 text-md-right">
                                    <Link to="/admin/dashboard" style={{ marginRight: "15px", fontSize: "13px" }}>
                                        Dashboard
                                    </Link>
                                    <Link to="/admin/manage-students" style={{ marginRight: "15px", fontSize: "13px" }}>
                                        Students
                                    </Link>
                                    <Link to="/admin/settings" style={{ fontSize: "13px" }}>
                                        Settings
                                    </Link>
                                </div>

                            </div>
                        </div>
                    </footer>
                </div>
            )}

            {role === "student" && (
                <div>
                    <footer id="footer" className="footer-area section-padding" style={{ padding: "30px 0" }}>
                        <div className="container">
                            <div className="row align-items-center">

                                {/* LEFT */}
                                <div className="col-md-6 col-sm-12">
                                    <p style={{ margin: 0, fontSize: "14px", color: "#ccc" }}>
                                        © {new Date().getFullYear()} Smart Study Planner
                                    </p>
                                    <p style={{ margin: 0, fontSize: "13px", color: "#aaa" }}>
                                        Plan smart • Study better • Track progress
                                    </p>
                                </div>

                                {/* RIGHT */}
                                <div className="col-md-6 col-sm-12 text-md-right">
                                    <Link to="/student" style={{ marginRight: "15px", fontSize: "14px" }}>
                                        Dashboard
                                    </Link>
                                    <Link to="/addtask" style={{ marginRight: "15px", fontSize: "14px" }}>
                                        My Tasks
                                    </Link>
                                    <Link to="/epstudent" style={{ fontSize: "14px" }}>
                                        Profile
                                    </Link>
                                </div>

                            </div>
                        </div>
                    </footer>
                </div>
            )}

            {!role && (
                <div>
                    <footer id="footer" className="footer-area section-padding">
                        <div className="container">
                            <div className="row">

                            {/* ABOUT */}
                            <div className="col-lg-3 col-md-6 col-sm-12 col-xs-12">
                                <h3 className="footer-title">Smart <span>Study Planner</span></h3>
                                <p style={{ color: "#ccc", fontSize: "14px" }}>
                                Smart Study Planner helps students plan daily study tasks,
                                track progress, and stay consistent to achieve academic goals
                                efficiently and stress-free.
                                </p>
                            </div>

                            {/* QUICK LINKS */}
                            <div className="col-lg-3 col-md-6 col-sm-12 col-xs-12">
                                <h3 className="footer-title">Quick <span>Links</span></h3>
                                <ul className="footer-link">
                                    <li><Link to="/">Home</Link></li>
                                    <li><Link to="/about">About Us</Link></li>
                                    <li><Link to="/contact">Contact Us</Link></li>
                                    <li><Link to="/login">Student Login</Link></li>
                                    <li><Link to="/register">Register</Link></li>
                                </ul>
                            </div>

                            {/* FEATURES */}
                            <div className="col-lg-3 col-md-6 col-sm-12 col-xs-12">
                                <h3 className="footer-title">Planner <span>Features</span></h3>
                                <ul className="footer-link">
                                    <li>Daily Study Planning</li>
                                    <li>Task & Topic Management</li>
                                    <li>Progress Tracking</li>
                                    <li>Smart Time Management</li>
                                    <li>Student-Friendly Interface</li>
                                </ul>
                            </div>

                            {/* CONTACT */}
                            <div className="col-lg-3 col-md-6 col-sm-12 col-xs-12">
                                <h3 className="footer-title">Contact <span>Info</span></h3>
                                <ul className="address">
                                    <li>
                                        <i className="lni-envelope"></i> ypsilonpvtltd.com
                                    </li>
                                    <li>
                                        <i className="lni-phone-handset"></i> 0731- 2431972, 4290730
                                    </li>
                                </ul>

                                <div className="social-icon">
                                    <Link to="#" className="facebook"><i className="lni-facebook-filled"></i></Link>
                                    <Link to="" className="twitter"><i className="lni-twitter-filled"></i></Link>
                                    <Link to="#" className="instagram"><i className="lni-instagram-filled"></i></Link>
                                    <Link to="#" className="linkedin"><i className="lni-linkedin-filled"></i></Link>
                                </div>
                            </div>

                        </div>

                        {/* COPYRIGHT */}
                        <div className="row mt-4">
                            <div className="col-12 text-center">
                                <p style={{ color: "#aaa", fontSize: "13px" }}>
                                    © {new Date().getFullYear()} Smart Study Planner. All Rights Reserved.
                                </p>
                            </div>
                        </div>

                        </div>
                    </footer>
                </div>
            )}
        </>
    )
}

export default Footer;