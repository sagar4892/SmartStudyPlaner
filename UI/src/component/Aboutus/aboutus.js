import { useState,useEffect } from 'react';

function Aboutus () {
    const [role, setRole] = useState(localStorage.getItem('role'));
    useEffect(()=>{
        const interval = setInterval(()=>{
            setRole(localStorage.getItem("role"));
        },200);
        
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {!role && (
                <div>
                    <section className="featured-bg section-padding">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <div className="section-title-header text-center">
                                        <h2 className="section-title">About Us</h2>
                                        <p>Plan Smart. Study Better. Succeed Faster.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-12 col-lg-6 col-xs-12">
                                    <img className="img-fluid" src="assets/img/about/img-2.avif" alt=""/>
                                </div>
                                <div className="col-md-12 col-lg-6 col-xs-12">
                                    <h2 className="intro-title">Who We Are</h2>
                                    <h3 className="title-sub">Smart Study Planner - <br />Your Personal Study Management Platform</h3>
                                    <p className="intro-desc">Smart Study Planner is a modern study management platform designed to help students plan their studies, manage daily tasks, and track academic progress efficiently. Our mission is to make learning organized, stress-free, and goal-oriented.</p>
                                    <div className="row">
                                        <div className="col-lg-6 col-md-12 col-xs-12">
                                            <div className="featured-item">
                                                <div className="icon">
                                                    <i className="lni-medal"></i>
                                                </div>
                                                <h3><a>Smart Study Planning</a></h3>
                                                <div className="featured-content">
                                                    <p>Structured and personalized study plans that help students manage time, complete syllabus, and stay consistent.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-12 col-xs-12">
                                            <div className="featured-item">
                                                <div className="icon">
                                                    <i className="lni-thumbs-up"></i>
                                                </div>
                                                <h3><a>Progress Tracking</a></h3>
                                                <div className="featured-content">
                                                    <p>Track daily tasks, monitor performance, and stay motivated with real-time progress updates.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default Aboutus;