import {Link} from "react-router-dom";
import "../Css/NavBar.css";

function NavBar(){
    return(
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to ="/" className="nav-link">CinePhile</Link>
            </div>
            <div className="nav-links">
                <Link to ="/" className="nav-link">Home🏠</Link>
                <Link to ="/Favo" className="nav-link">Favorites❤️</Link>
            </div>
        </nav>
    );
}

export default NavBar;