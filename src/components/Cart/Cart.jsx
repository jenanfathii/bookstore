import { Link } from "react-router-dom";
import "./Cart.css";

function Cart({ cart, removeFromCart, updateQuantity }) {
    const total = cart.reduce(
        (sum, book) => sum + Number(book.price) * book.quantity,
        0
    );

    return (
        <main className="cart">
            <h1>Your Cart</h1>

            {cart.length === 0 ? (
                <div className="cart-empty">
                    <p>Your cart is empty.</p>
                    <Link to="/books">Browse books</Link>
                </div>
            ) : (
                <>
                    {cart.map((book) => (
                        <div className="cart-item" key={book.id}>
                            <img src={book.image} alt={book.title} />
                            <div className="cart-info">
                                <h2>{book.title}</h2>
                                <p>{book.author}</p>
                                <strong>{book.price} LYD</strong>
                            </div>
                            <div className="quantity-controls">
                                <button type="button" aria-label={`Decrease ${book.title}`} onClick={() => updateQuantity(book.id, -1)}>−</button>
                                <span>{book.quantity}</span>
                                <button type="button" aria-label={`Increase ${book.title}`} onClick={() => updateQuantity(book.id, 1)}>+</button>
                            </div>
                            <button type="button" className="cart-remove" onClick={() => removeFromCart(book.id)}>
                                Remove
                            </button>
                        </div>
                    ))}
                    <h2 className="cart-total">Total: {total} LYD</h2>
                </>
            )}
        </main>
    );
}

export default Cart;