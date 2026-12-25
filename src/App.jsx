import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Bookshelf from "./components/Bookshelf/Bookshelf";
import Books from "./components/Books/Books";
import BookDetails from "./components/BookDetails/BookDetails";
import Discover from "./components/Discover/Discover";
import Categories from "./components/Categories/Categories";
import Cart from "./components/Cart/Cart";
import Wishlist from "./components/Wishlist/Wishlist";
import YouthBox from "./components/YouthBox/YouthBox";
import Contact from "./components/Contact/Contact";
import About from "./components/About/About";
import books from "./data/books";
import Footer from "./components/Footer/Footer";
import { WishlistContext } from "./WishListContext";
const load = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

function NotFound() {
    return (
        <main className="not-found">
            <h1>Page not found</h1>
            <Link to="/">Back to home</Link>
        </main>
    );
}
function App() {
  const [cart, setCart] = useState(() => load("cart"));
  const [wishlist, setWishlist] = useState(() => load("wishlist"));
const [message, setMessage] = useState("");

useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2500);
    return () => clearTimeout(timer);
}, [message]);
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (book) => {
    setMessage(`${book.title} added to cart`);
    setCart((current) =>
      current.some((item) => item.id === book.id)
        ? current.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        )
        : [...current, { ...book, quantity: 1 }]
    );
  };

  const removeFromCart = (id) =>
    setCart((current) => current.filter((item) => item.id !== id));

  const updateQuantity = (id, amount) =>
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );

  return (
    <WishlistContext.Provider value={{ wishlist, setWishlist}}>
    <BrowserRouter>
    <ScrollToTop />
      <Navbar cart={cart} wishlist={wishlist} />
      <Routes>
        <Route path="/" element={<main><Hero /><Bookshelf addToCart={addToCart} /></main>} />
        <Route path="/books" element={<Books addToCart={addToCart} />} />
        <Route path="/book/:id" element={<BookDetails addToCart={addToCart} wishlist={wishlist} setWishlist={setWishlist} />} />
        <Route path="/discover" element={<Discover addToCart={addToCart} />} />
        <Route path="/categories" element={<Categories books={books} addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />} />
        <Route path="/wishlist" element={<Wishlist wishlist={wishlist} setWishlist={setWishlist} />} />
        <Route path="/youth-box" element={<YouthBox />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
     <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <div role="status">
    {message && <div className="toast">{message}</div>}
</div>
    </BrowserRouter>
    </WishlistContext.Provider>
  );
}

export default App;
