import { useState,useEffect } from 'react';

function Features () {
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
                    <section className="services section-padding">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <div className="section-title-header text-center">
                                        <h2 className="section-title">Smart Study Planner Features</h2>
                                        <p>Everything you need to plan, track, and achieve your study goals efficiently</p>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                {/* Features item */}
                                <div className="col-md-6 col-lg-4 col-xs-12">
                                    <div className="services-item wow fadeInRight" data-wow-delay="0.2s">
                                        <div className="icon">
                                            <i className="lni-calendar"></i>
                                        </div>
                                        <div className="services-content">
                                            <h3><a>Smart Study Planning</a></h3>
                                            <p>Create structured study plans with subjects, topics, and timelines for better daily preparation.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* Features item */}
                                <div className="col-md-6 col-lg-4 col-xs-12">
                                    <div className="services-item wow fadeInRight" data-wow-delay="0.4s">
                                        <div className="icon">
                                            <i className="lni-book"></i>
                                        </div>
                                        <div className="services-content">
                                            <h3><a>Subject & Topic Management</a></h3>
                                            <p>Organize subjects and topics clearly to focus on important areas without missing concepts.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* Features item */}
                                <div className="col-md-6 col-lg-4 col-xs-12">
                                    <div className="services-item wow fadeInRight" data-wow-delay="0.6s">
                                        <div className="icon">
                                            <i className="lni-check-box"></i>
                                        </div>
                                        <div className="services-content">
                                            <h3><a>Task Tracking System</a></h3>
                                            <p>Track daily tasks, update progress status, and stay consistent with your study routine.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* Features item */}
                                <div className="col-md-6 col-lg-4 col-xs-12">
                                    <div className="services-item wow fadeInRight" data-wow-delay="0.8s">
                                        <div className="icon">
                                            <i className="lni-alarm-clock"></i>
                                        </div>
                                        <div className="services-content">
                                            <h3><a>Time Management</a></h3>
                                            <p>Allocate study hours wisely and balance subjects to improve productivity every day.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* Features item */}
                                <div className="col-md-6 col-lg-4 col-xs-12">
                                    <div className="services-item wow fadeInRight" data-wow-delay="1s">
                                        <div className="icon">
                                            <i className="lni-stats-up"></i>
                                        </div>
                                        <div className="services-content">
                                            <h3><a>Progress Monitoring</a></h3>
                                            <p>Monitor your learning progress through completed tasks and achieved study milestones.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* Features item */}
                                <div className="col-md-6 col-lg-4 col-xs-12">
                                    <div className="services-item wow fadeInRight" data-wow-delay="1.2s">
                                        <div className="icon">
                                            <i className="lni-graduation"></i>
                                        </div>
                                        <div className="services-content">
                                            <h3><a>Student Friendly Interface</a></h3>
                                            <p>Simple and intuitive interface designed to help students focus more on learning.</p>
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

export default Features;