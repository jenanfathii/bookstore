import { Link } from "react-router-dom";
import "./BookCard.css";

function BookCard({ book, addToCart }) {
    return (
        <article className="book book-link">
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