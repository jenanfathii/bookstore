import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const links = [
    ["/", "Home"],
    ["/books", "Books"],
    ["/discover", "Discover"],
    ["/categories", "Categories"],
    ["/youth-box", "Youth Box"],
    ["/contact", "Contact"],
    ["/about", "About"],
];

function Navbar({ cart, wishlist }) {
    const cartCount = cart.reduce((total, book) => total + book.quantity, 0);

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <span className="logo-mark" aria-hidden="true" />
                Chapter One
            </Link>

            <div className="nav-links">
                {links.map(([to, label]) => (
                    <NavLink key={to} to={to}>{label}</NavLink>
                ))}
            </div>

            <div className="nav-actions">
                <Link to="/wishlist" aria-label={`Wishlist, ${wishlist.length} books`}>
                    ♡ {wishlist.length}
                </Link>
                <Link to="/cart" aria-label={`Cart, ${cartCount} items`}>
                    🛒 {cartCount}
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;