import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import books from "../../data/books";
import "./Navbar.css";

function Navbar({ cart, wishlist, searchTerm, setSearchTerm }) {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const query = searchTerm.trim().toLowerCase();
    const matchingBooks = query
        ? books.filter((book) =>
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query)
        )
        : [];

    const closeMenu = () => setMenuOpen(false);
    const submitSearch = (event) => {
        event.preventDefault();
        if (matchingBooks.length > 0) {
            navigate(`/book/${matchingBooks[0].id}`);
            setSearchOpen(false);
            closeMenu();
        }
    };

    const itemCount = cart.reduce(
        (total, book) => total + book.quantity,
        0
    );

    return (
        <nav className="navbar" aria-label="Main navigation">
            <div className="navbar-inner">
                <Link className="navbar-brand" to="/" onClick={closeMenu}>
                    Nook <span>&amp;</span> Novel
                </Link>

                <button
                    className="menu-toggle"
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setMenuOpen((isOpen) => !isOpen)}
                >
                    <span aria-hidden="true" className={menuOpen ? "menu-icon is-open" : "menu-icon"}>
                        <span />
                        <span />
                        <span />
                    </span>
                </button>

                <div
                    id="primary-navigation"
                    className={menuOpen ? "navbar-content is-open" : "navbar-content"}
                >
                    <div className="nav-links">
                        <Link to="/" onClick={closeMenu}>Home</Link>
                        <Link to="/discover" onClick={closeMenu}>Discover</Link>
                        <Link to="/categories" onClick={closeMenu}>Categories</Link>
                        <Link to="/youth-box" onClick={closeMenu}>Youth Box</Link>
                        <Link to="/contact" onClick={closeMenu}>Contact</Link>
                        <Link to="/about" onClick={closeMenu}>About</Link>
                    </div>

                    <div className="nav-actions">
                        <div
                            className="search-wrapper"
                            onBlur={(event) => {
                                if (!event.currentTarget.contains(event.relatedTarget)) {
                                    setSearchOpen(false);
                                }
                            }}
                        >
                            <form className="nav-search" role="search" onSubmit={submitSearch}>
                                <label className="sr-only" htmlFor="navbar-search">
                                    Search books by title or author
                                </label>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <circle cx="10.8" cy="10.8" r="6.3" />
                                    <path d="m15.5 15.5 4.2 4.2" />
                                </svg>
                                <input
                                    id="navbar-search"
                                    type="search"
                                    placeholder="Search books"
                                    value={searchTerm}
                                    autoComplete="off"
                                    aria-controls="navbar-search-results"
                                    aria-expanded={searchOpen && query.length > 0}
                                    onFocus={() => setSearchOpen(true)}
                                    onChange={(event) => {
                                        setSearchTerm(event.target.value);
                                        setSearchOpen(true);
                                    }}
                                    onKeyDown={(event) => {
                                        if (event.key === "Escape") setSearchOpen(false);
                                    }}
                                />
                            </form>

                            {searchOpen && query && (
                                <div className="search-results" id="navbar-search-results">
                                    {matchingBooks.length > 0 ? (
                                        <>
                                            <p className="search-results-label" aria-live="polite">
                                                {matchingBooks.length} {matchingBooks.length === 1 ? "book" : "books"} found
                                            </p>
                                            <ul>
                                                {matchingBooks.map((book) => (
                                                    <li key={book.id}>
                                                        <Link
                                                            to={`/book/${book.id}`}
                                                            onClick={() => {
                                                                setSearchOpen(false);
                                                                closeMenu();
                                                            }}
                                                        >
                                                            <span>{book.title}</span>
                                                            <span>{book.author}</span>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    ) : (
                                        <p className="search-empty" role="status">
                                            No books found. Try another title or author.
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        <Link
                            className="nav-action"
                            to="/wishlist"
                            aria-label={`Wishlist, ${wishlist.length} ${wishlist.length === 1 ? "item" : "items"}`}
                            onClick={closeMenu}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M20.2 8.7c0 4.1-8.2 10.1-8.2 10.1S3.8 12.8 3.8 8.7a4.2 4.2 0 0 1 8.2-1.3 4.2 4.2 0 0 1 8.2 1.3Z" />
                            </svg>
                            <span className="action-label">Wishlist</span>
                            <span className="action-count">{wishlist.length}</span>
                        </Link>

                        <Link
                            className="nav-action"
                            to="/cart"
                            aria-label={`Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
                            onClick={closeMenu}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M3 4h2l2.1 11.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.5L21 8H6" />
                                <circle cx="10" cy="20" r="1" />
                                <circle cx="18" cy="20" r="1" />
                            </svg>
                            <span className="action-label">Cart</span>
                            <span className="action-count">{itemCount}</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;