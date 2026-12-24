import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import books from "../../data/books";
import "./Hero.css";

function Hero() {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const search = (e) => {
        e.preventDefault();
        navigate(`/books?q=${encodeURIComponent(query.trim())}`);
    };

    return (
        <section className="hero">
            <div>
                <h1>Find your next chapter.</h1>
                <p>Stories and ideas that stay with you long after the last page.</p>
                <form className="hero-search" onSubmit={search}>
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Title or author"
                        aria-label="Search books"
                    />
                    <button type="submit">Search</button>
                </form>
            </div>

            <div className="hero-covers">
                {books.slice(0, 3).map((book) => (
                    <Link key={book.id} to={`/book/${book.id}`}>
                        <img src={book.image} alt={book.title} />
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default Hero;