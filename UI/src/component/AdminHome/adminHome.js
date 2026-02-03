import './adminHome.css';
import { Outlet,useLocation } from 'react-router-dom';

function AdminHome() {
    const location = useLocation();
    const showBanner = location.pathname === '/admin';

    return (
        <>
            {showBanner && (
                <div id="page-banner-area" className="page-banner admin-dash">
                    <div className="page-banner-title">
                        <div className="text-center">
                            <h2>Admin Dashboard</h2>
                        </div>
                    </div>
                </div>
            )}
            
            {/* Nested Admin Pages Render Here */}
            <div>
                <Outlet />
            </div>
        </>
    );
}

export default AdminHome;