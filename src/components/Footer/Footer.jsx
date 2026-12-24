import { Link } from "react-router-dom";
import books from "../../data/books";
import "./Footer.css";

function Footer() {
    const bestsellers = books.filter((book) => book.isBestseller);

    return (
        <footer className="site-footer">
            <div className="footer-ribbon">
                <span aria-hidden="true">✦</span>
                <p>Every story starts somewhere. Find yours at Chapter One.</p>
                <Link to="/books">Browse the bookshop <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="footer-main page-wrap">
                <div className="footer-brand-block">
                    <Link className="footer-brand" to="/">
                        <span className="footer-brand-mark" aria-hidden="true">01</span>
                        <span>Chapter One</span>
                    </Link>
                    <p>A happy little corner of the internet for people who love a good book.</p>
                    <Link className="footer-discover-link" to="/discover">Find your next read <span aria-hidden="true">↗</span></Link>
                </div>

                <div className="footer-favorites">
                    <p className="footer-label">READER FAVORITES</p>
                    <div className="footer-bestsellers">
                        {bestsellers.map((book) => (
                            <Link className="footer-book" key={book.id} to={`/book/${book.id}`}>
                                <img src={book.image} alt="" />
                                <span>
                                    <strong>{book.title}</strong>
                                    <small>{book.author}</small>
                                </span>
                                <span className="footer-book-arrow" aria-hidden="true">↗</span>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="footer-bottom">
                    <nav className="footer-links" aria-label="Footer navigation">
                        <Link to="/">Home</Link>
                        <Link to="/books">Bookshop</Link>
                        <Link to="/categories">Categories</Link>
                        <Link to="/discover">Discover</Link>
                        <Link to="/youth-box">Youth Box</Link>
                        <Link to="/contact">Contact</Link>
                        <Link to="/about">Our story</Link>
                    </nav>
                    <span className="footer-copyright">© Chapter One · A good place to begin.</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
