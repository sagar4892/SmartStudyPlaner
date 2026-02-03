import './topbar.css';
import { Link,useNavigate } from 'react-router-dom';
import { useState,useEffect } from "react";

function Topbar () {
    const [role, setRole] = useState("");
    const name = localStorage.getItem("name");
    const navigate = useNavigate();

    useEffect(() => {
        const syncRole = () => setRole(localStorage.getItem("role"));
        syncRole();
        window.addEventListener("storage", syncRole);
        return () => window.removeEventListener("storage", syncRole);
    }, []);
    
    const handleLogout = () => {
        localStorage.clear();
        setRole(null);
        window.dispatchEvent(new Event("storage"));
        navigate("/");
    };

    return (
        <>
            {/* ADMIN UI */}
            {role === "admin" && (
                <div className="top-bar">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-7 col-md-8 col-xs-12">
                                <p className='username'>Hi {name} 👑</p>
                            </div>

                            <div className="col-lg-5 col-md-4 col-xs-12">
                                {/* Social Icons & Login/Register */}
                                <div className="roof-social float-right">
                                    <Link to="#" className="facebook"><i className="lni-facebook-filled"></i></Link>
                                    <Link to="#" className="twitter"><i className="lni-twitter-filled"></i></Link>
                                    <Link to="#" className="instagram"><i className="lni-instagram-filled"></i></Link>
                                    <Link to="#" className="linkedin"><i className="lni-linkedin-filled"></i></Link>
                                </div>
                                <div className="header-top-right float-right">
                                    <Link to="/" className="header-top-button" onClick={handleLogout}><i className="lni-lock"></i> Log Out</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* STUDENT UI */}
            {role === "student" && (
                <div className="top-bar">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-7 col-md-8 col-xs-12">
                                <p className='username'>Hi {name} 🧑‍🎓</p>
                            </div>

                            <div className="col-lg-5 col-md-4 col-xs-12">
                                {/* Social Icons & Login/Register */}
                                <div className="roof-social float-right">
                                    <Link to="#" className="facebook"><i className="lni-facebook-filled"></i></Link>
                                    <Link to="#" className="twitter"><i className="lni-twitter-filled"></i></Link>
                                    <Link to="#" className="instagram"><i className="lni-instagram-filled"></i></Link>
                                    <Link to="#" className="linkedin"><i className="lni-linkedin-filled"></i></Link>
                                </div>
                                <div className="header-top-right float-right">
                                    <Link to="/" className="header-top-button" onClick={handleLogout}><i className="lni-lock"></i> Log Out</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* PUBLIC UI */}
            {!role && (
                <div className="top-bar">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-7 col-md-8 col-xs-12">
                                {/* Contact Info */}
                                <ul className="links clearfix tplinks">
                                    <li><i className="lni-phone-handset"></i>0731- 2431972, 4290730</li>
                                    <li><i className="lni-envelope"></i>studyplanner@gmail.com</li>
                                    <li><i className="lni-map-marker"></i>Abhay Prashal B-block</li>
                                </ul>
                            </div>

                            <div className="col-lg-5 col-md-4 col-xs-12">
                                {/* Social Icons & Login/Register */}
                                <div className="roof-social float-right">
                                    <Link to="#" className="facebook"><i className="lni-facebook-filled"></i></Link>
                                    <Link to="#" className="twitter"><i className="lni-twitter-filled"></i></Link>
                                    <Link to="#" className="instagram"><i className="lni-instagram-filled"></i></Link>
                                    <Link to="#" className="linkedin"><i className="lni-linkedin-filled"></i></Link>
                                </div>
                                <div className="header-top-right float-right">
                                    <Link to="/login" className="header-top-button"><i className="lni-lock"></i> Log In</Link> |
                                    <Link to="/register" className="header-top-button"><i className="lni-pencil"></i> Register</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Topbar;