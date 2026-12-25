import { Link } from "react-router-dom";
import BookCard from "../BookCard/BookCard";
import "./Wishlist.css";

function Wishlist({ wishlist, setWishlist }) {
    const remove = (id) =>
        setWishlist((current) => current.filter((item) => item.id !== id));

    return (
        <main className="wishlist">
            <h1>My Wishlist</h1>

            {wishlist.length === 0 ? (
                <div className="wishlist-empty">
                    <p>Your wishlist is empty.</p>
                    <Link to="/books">Browse books</Link>
                </div>
            ) : (
                <div className="wishlist-books">
                    {wishlist.map((book) => (
                        <div className="wishlist-book" key={book.id}>
                            <BookCard book={book} />
                            <button type="button" onClick={() => remove(book.id)}>
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}

export default Wishlist;