import { useState,useEffect } from 'react';

function HomePage () {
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
                <div id="page-banner-area" className="page-banner">
                    <div className="page-banner-title">
                        <div className="text-center">
                            <h2>Home Page</h2>
                            <a><i className="lni-home"></i> Home</a>
                            <span className="crumbs-spacer"><i className="lni-chevron-right"></i></span>
                            <span className="current">Current Page</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default HomePage;