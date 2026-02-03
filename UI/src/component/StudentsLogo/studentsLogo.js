import { useState,useEffect } from 'react';

function StudentsLogo () {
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
                    <section id="clients-logo" className="section-padding">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-2 col-md-4 col-xs-12">
                                    <div className="client-logo">
                                        <a href="#"><img className="img-fluid" src="assets/img/clients/img1.jpg" alt=""/></a>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-4 col-xs-12">
                                    <div className="client-logo">
                                        <a href="#"><img className="img-fluid" src="assets/img/clients/img2.jpg" alt=""/></a>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-4 col-xs-12">
                                    <div className="client-logo">
                                        <a href="#"><img className="img-fluid" src="assets/img/clients/img3.jpg" alt=""/></a>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-4 col-xs-12">
                                    <div className="client-logo">
                                        <a href="#"><img className="img-fluid" src="assets/img/clients/img4.webp" alt=""/></a>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-4 col-xs-12">
                                    <div className="client-logo">
                                        <a href="#"><img className="img-fluid" src="assets/img/clients/img5.jpg" alt=""/></a>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-4 col-xs-12">
                                    <div className="client-logo">
                                        <a href="#"><img className="img-fluid" src="assets/img/clients/img6.jpg" alt=""/></a>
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

export default StudentsLogo;