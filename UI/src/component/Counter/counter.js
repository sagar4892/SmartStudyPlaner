import './counter.css';
import { useState,useEffect } from 'react';

function Counter () {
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
                    <section className="counter-section section-padding" data-stellar-background-ratio="0.5">
                        <div className="container">
                            <div className="row">
                                {/* Counter Item */}
                                <div className="col-lg-3 col-md-6 col-xs-12 work-counter-widget text-center">
                                    <div className="counter">
                                    <div className="icon"><i className="lni-users text-primary" style={{ fontSize: "40px" }}></i></div>
                                    <div className="counterUp">1200</div>
                                        <p>Active Atudents</p>
                                    </div>
                                </div>
                                {/* Counter Item */}
                                <div className="col-lg-3 col-md-6 col-xs-12 work-counter-widget text-center">
                                    <div className="counter">
                                    <div className="icon"><i className="lni-book text-success" style={{ fontSize: "40px" }}></i></div>
                                    <div className="counterUp">850</div>
                                        <p>Study Plans Created</p>
                                    </div>
                                </div>
                                {/* Counter Item */}
                                <div className="col-lg-3 col-md-6 col-xs-12 work-counter-widget text-center">
                                    <div className="counter">
                                    <div className="icon"><i className="lni-check-box text-warning" style={{ fontSize: "40px" }}></i></div>
                                    <div className="counterUp">5400</div>
                                        <p>Task Completed</p>
                                    </div>
                                </div>
                                {/* Counter Item */}
                                <div className="col-lg-3 col-md-6 col-xs-12 work-counter-widget text-center">
                                    <div className="counter">
                                    <div className="icon"><i className="lni-timer text-danger" style={{ fontSize: "40px" }}></i></div>
                                    <div className="counterUp">18000</div>
                                        <p>Study Hours Logged</p>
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

export default Counter;