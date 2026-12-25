import { Link, useParams } from "react-router-dom";
import books from "../../data/books";
import "./BookDetails.css";

function BookDetails({ addToCart, wishlist, setWishlist }) {
    const { id } = useParams();
    const book = books.find((item) => item.id === Number(id));

    if (!book) {
        return (
            <main className="book-details">
                <p>Book not found.</p>
                <Link to="/books">Back to all books</Link>
            </main>
        );
    }

    const isInWishlist = wishlist.some((item) => item.id === book.id);

    const toggleWishlist = () => {
        setWishlist((current) =>
            isInWishlist
                ? current.filter((item) => item.id !== book.id)
                : [...current, book]
        );
    };

    return (
        <main className="book-details">
            <img src={book.image} alt={book.title} />
            <div>
                <h1>{book.title}</h1>
                <p className="details-author">{book.author} · {book.category}</p>
                <p className="details-price">{book.price} LYD</p>
               <p className="details-description">{book.description}</p>
                <div className="details-actions">
                    <button type="button" className="details-add" onClick={() => addToCart(book)}>
                        Add to Cart
                    </button>
                    <button type="button" className="details-wish" onClick={toggleWishlist}>
                        {isInWishlist ? "♥ Remove from Wishlist" : "♡ Add to Wishlist"}
                    </button>
                </div>
            </div>
        </main>
    );
}

export default BookDetails;