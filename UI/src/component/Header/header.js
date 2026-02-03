import Topbar from "../Topbar/topbar";
import Navbar from "../Navbar/navbar.js";
import Auth from '../AuthComponent/auth.js';

function Header () {
    
    return (
        <>
            <Auth />
            <header id="header-wrap">
                <Topbar />
                <Navbar/>
            </header>
        </>
    )
}

export default Header;