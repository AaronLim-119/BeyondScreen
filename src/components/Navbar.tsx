import {Popcorn, Search, UserRound} from "lucide-react"; // ready made icon from Lucide 
import "./Navbar.css"; // import functionality from another file/library

function Navbar() {
    return (
        <header className="navbar">

            {/* brand logo */}
            <a href="#home" className="navbar-logo"> {/* className JSX = class HTML */}
                <Popcorn size={28}/> {/* passes 28 num property to icon component */}
                <span>Beyond
                    <span className="logo-accent">Screen</span>
                </span>
            </a>

            {/* navigation links */}
            <nav className="nav-links">
                <a href="#home" className="active">Home</a>
                <a href="#movies">Movies</a>
                <a href="#cinemas">Cinemas</a>
                <a href="#watchlist">Watchlist</a>
                <a href="#booking">My Bookings</a>
            </nav>

            {/* navigation actions */}
            <div className="nav-actions">
                <button className="icon-button" aria-label="Search"> {/* aria-label helps screen readers understand what a button does */}
                    <Search size={22}/>
                </button>

                <button className="icon-button" aria-label="My account">
                    <UserRound size={22}/>
                </button>
            </div>

        </header>
    );
}

export default Navbar;