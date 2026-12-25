import { Link } from "react-router-dom";
import "./BookCard.css";
import { useContext } from "react";
import { WishlistContext } from "../../WishListContext";
function BookCard({ book, addToCart }) {
   const { wishlist, setWishlist } = useContext(WishlistContext);
const saved = wishlist.some((item) => item.id === book.id);

const toggle = () =>
    setWishlist((current) =>
        saved ? current.filter((item) => item.id !== book.id) : [...current, book]
    );
    return (
        <article className="book book-link">
            <button type="button" className="book-heart" onClick={toggle} aria-pressed={saved} aria-label={`Save ${book.title}`}>
    {saved ? "♥" : "♡"}
</button>
            {book.isBestseller && <span className="book-ribbon">Best seller</span>}

            <Link to={`/book/${book.id}`} className="book-info">
                <img src={book.image} alt={book.title} />
                <h3>{book.title}</h3>
                <p>{book.author}</p>
            </Link>

            <div className="book-buy">
                <strong>{book.price} LYD</strong>
                {addToCart && (
                    <button
                        type="button"
                        onClick={() => addToCart(book)}
                        aria-label={`Add ${book.title} to cart`}
                    >
                        Add
                    </button>
                )}
            </div>
        </article>
    );
}

export default BookCard;