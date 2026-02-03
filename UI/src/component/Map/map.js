import { useState,useEffect } from 'react';

function Map () {
    const [role, setRole] = useState(localStorage.getItem('role'));
    useEffect(()=>{
        const interval = setInterval(()=>{
            setRole(localStorage.getItem("role"));
        },200);
        
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {role === "admin" && (<div></div>)}
            {role === "student" && (<div></div>)}
            {!role && (
                <div>
                    <section id="google-map-area">
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-12">
                                    <div id="container-map">
                                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.07949094446!2d75.87533281099502!3d22.72528662727076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd400a8df843%3A0x5410c632114a974e!2sUniversal%20Informatics!5e0!3m2!1sen!2sin!4v1768638216679!5m2!1sen!2sin" width="100%" height="100%" style={{border:0}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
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

export default Map;