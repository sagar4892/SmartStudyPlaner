import './navbar.css';
import { Link } from 'react-router-dom';
import { useState,useEffect } from 'react';

function Navbar() {
    const [role, setRole] = useState(localStorage.getItem('role'));
    useEffect(()=>{
        const syncRole = () => setRole(localStorage.getItem("role"));
        syncRole();
        window.addEventListener("storage", syncRole);
        return () => window.removeEventListener("storage", syncRole);
    }, []);

    return (
        <>
            {/* ADMIN UI */}
            {role === "admin" && (
                <nav className="navbar navbar-expand-lg navbar-light" data-toggle="sticky-onscroll">
                    <div className="container">
                        {/* Brand and toggle get grouped for better mobile display */}
                        <div className="navbar-header">
                            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#main-navbar" aria-controls="main-navbar" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                                <span className="lin-menu"></span>
                            </button>
                            <Link to="/" className="navbar-brand"><img src="assets/img/logo.png" style={{height:40,width:40}} alt="logo"/>
                                <div id="loop">
                                    <h2>
                                        <span>
                                            <span>Smart</span>
                                            <span>Study</span>
                                            <span>Planner</span>
                                        </span>
                                    </h2>
                                </div>
                            </Link>
                        </div>

                        <div className="collapse navbar-collapse" id="main-navbar">
                            <ul className="navbar-nav mr-auto w-100 justify-content-center">

                                <li className="nav-item dropdown active">
                                    <Link to="/admin" className="nav-link">
                                        Dashboard<i className="fa fa-angle-down"></i>
                                    </Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <a href="#!" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                        My Profile<i className="fa fa-angle-down"></i>
                                    </a>
                                    <div className="dropdown-menu">
                                        <Link to="/epadmin" className="dropdown-item">Edit Profile</Link>
                                        <Link to="/cpadmin" className="dropdown-item">Change Password</Link>
                                    </div>
                                </li>
                                <li className="nav-item dropdown">
                                    <Link to="/managestudents" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                        Manage Students<i className="fa fa-angle-down"></i>
                                    </Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <a href="#!" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                        Manage Subject<i className="fa fa-angle-down"></i>
                                    </a>
                                    <div className="dropdown-menu">
                                        <Link to="/addclass" className="dropdown-item">Add Classes</Link>
                                        <Link to="/addsubject" className="dropdown-item">Add Subjects</Link>
                                        <Link to="/addtopic" className="dropdown-item">Add Topics</Link>
                                    </div>
                                </li>
                        
                            </ul>
                        </div>
                    </div>

                    {/* Mobile Menu Start (Common) */}
                    <ul className="mobile-menu">
                        {/* Smart Study Planner page could override links here if needed */}
                        <li><Link to="/admin">Dashboard</Link></li>
                        <li><a href="#!">My Profile</a>
                            <ul className="dropdown">
                                <li><Link to="/epadmin">Edit Profile</Link></li>
                                <li><Link to="/cpadmin">Change Password</Link></li>
                            </ul>
                        </li>
                        <li><Link to="/managestudents">Manage Students</Link></li>
                        <li><a href="#!">Manage Subject</a>
                            <ul className="dropdown">
                                <li><Link to="/addclass">Add classes</Link></li>
                                <li><Link to="/addsubject">Add Subjects</Link></li>
                                <li><Link to="/addtopic">Add Topics</Link></li>
                            </ul>
                        </li>
                    </ul>
                </nav>
            )}

            {/* STUDENT UI */}
            {role === "student" && (
                <nav className="navbar navbar-expand-lg navbar-light" data-toggle="sticky-onscroll">
                    <div className="container">
                        {/* Brand and toggle get grouped for better mobile display */}
                        <div className="navbar-header">
                            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#main-navbar" aria-controls="main-navbar" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                                <span className="lin-menu"></span>
                            </button>
                            <Link to="/" className="navbar-brand"><img src="assets/img/logo.png" style={{height:40,width:40}} alt="logo"/>
                                <div id="loop">
                                    <h2>
                                        <span>
                                            <span>Smart</span>
                                            <span>Study</span>
                                            <span>Planner</span>
                                        </span>
                                    </h2>
                                </div>
                            </Link>
                        </div>

                        <div className="collapse navbar-collapse" id="main-navbar">
                            <ul className="navbar-nav mr-auto w-100 justify-content-center">

                                <li className="nav-item dropdown active">
                                    <Link to="/student" className="nav-link">
                                        Dashboard<i className="fa fa-angle-down"></i>
                                    </Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <a href="#!" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                        My Profile<i className="fa fa-angle-down"></i>
                                    </a>
                                    <div className="dropdown-menu">
                                        <Link to="/epstudent" className="dropdown-item">Edit Profile</Link>
                                        <Link to="/cpstudent" className="dropdown-item">Change Password</Link>
                                    </div>
                                </li>
                                <li className="nav-item">
                                    <Link to="/createplan" className="nav-link ">
                                        Create Plan<i className="fa "></i>
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/addtask" className="nav-link">
                                        Add Task<i className="fa fa-angle-down"></i>
                                    </Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <a href="#!" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                        Habit Track<i className="fa fa-angle-down"></i>
                                    </a>
                                    <div className="dropdown-menu">
                                        <Link to="/edit-habit" className="dropdown-item">Edit Habit</Link>
                                        <Link to="/habit-history" className="dropdown-item">Habit History</Link>
                                        <Link to="/habit-analytics" className="dropdown-item">Analytics</Link>
                                    </div>
                                </li>
                                <li className="nav-item dropdown">
                                    <a href="#!" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                        Burnout Track<i className="fa fa-angle-down"></i>
                                    </a>
                                    <div className="dropdown-menu">
                                        <Link to="/burnout-status" className="dropdown-item">Burout Score</Link>
                                        <Link to="/burnout-history" className="dropdown-item">Burout History</Link>
                                        <Link to="/burnout-analytics" className="dropdown-item">Analytics</Link>
                                    </div>
                                </li>

                            </ul>
                        </div>
                    </div>

                    {/* Mobile Menu Start (Common) */}
                    <ul className="mobile-menu">
                        {/* Smart Study Planner page could override links here if needed */}
                        <li><Link to="/student">Dashboard</Link></li>
                        <li><a href="#!">My Profile</a>
                            <ul className="dropdown">
                                <li><Link to="/epstudent">Edit Profile</Link></li>
                                <li><Link to="/cpstudent">Change Password</Link></li>
                            </ul>
                        </li>
                        <li><Link to="/createplan">Create Plan</Link></li>
                        <li><Link to="/addtask">Add Task</Link></li>
                        <li><a href="#!">Habit Track</a>
                            <ul className="dropdown">
                                <li><Link to="/edit-habit">Edit Habit</Link></li>
                                <li><Link to="/habit-history">Habit History</Link></li>
                                <li><Link to="/habit-analytics">Analytics</Link></li>
                            </ul>
                        </li>
                        <li><a href="#!">Burnout Track</a>
                            <ul className="dropdown">
                                <li><Link to="/burnout-score">Burnout Score</Link></li>
                                <li><Link to="/burnout-history">Burnout History</Link></li>
                                <li><Link to="/burnout-analytics">Analytics</Link></li>
                            </ul>
                        </li>
                    </ul>
                </nav>
            )}

            {/* PUBLIC UI */}
            {!role && (
                <nav className="navbar navbar-expand-lg navbar-light bg-white" data-toggle="sticky-onscroll">
                    <div className="container">
                        {/* Brand and toggle get grouped for better mobile display */}
                        <div className="navbar-header">
                            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#main-navbar" aria-controls="main-navbar" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                                <span className="lin-menu"></span>
                            </button>
                            <Link to="/" className="navbar-brand"><img src="assets/img/logo.png" style={{height:40,width:40}} alt="logo"/>
                                <div id="loop">
                                    <h2>
                                        <span>
                                            <span>Smart</span>
                                            <span>Study</span>
                                            <span>Planner</span>
                                        </span>
                                    </h2>
                                </div>
                            </Link>
                        </div>

                        <div className="collapse navbar-collapse" id="main-navbar">
                            <ul className="navbar-nav mr-auto w-100 justify-content-center">

                                <li className="nav-item dropdown active">
                                    <Link to="/" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                        Home</Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <Link to="/aboutus" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                    About Us</Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <Link to="/features" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                    Features</Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <Link to="/blog" className="nav-link dropdown-toggle" data-toggle="dropdown">
                                    Blog</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/feedback" className="nav-link">
                                    Feedback</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/contactus" className="nav-link">
                                    Contact Us</Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Mobile Menu Start (Common) */}
                    <ul className="mobile-menu">
                        {/* Smart Study Planner page could override links here if needed */}
                        <li><Link to="/home">Home</Link></li>
                        <li><Link to="/aboutus">About Us</Link></li>
                        <li><Link to="/features">Features</Link></li>
                        <li><Link to="/blog">Blog</Link></li>
                        <li><Link to="/feedback">Feedback</Link></li>
                        <li><Link to="/contactus">Contact Us</Link></li>
                    </ul>
                </nav>
            )}
        </>
    )
}

export default Navbar;