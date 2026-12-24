import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import BookCard from "../BookCard/BookCard";
import books from "../../data/books";
import "./Books.css";

const categories = ["All", ...new Set(books.map((book) => book.category))];

function Books({ addToCart }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const searchTerm = searchParams.get("q") || "";
    const [selectedCategory, setSelectedCategory] = useState("All");

    const query = searchTerm.trim().toLowerCase();

    const filteredBooks = books.filter((book) => {
        const matchesCategory =
            selectedCategory === "All" || book.category === selectedCategory;
        const matchesSearch =
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    return (
        <main className="all-books">
            <header className="all-books-header">
                <h1>Discover your next read</h1>
                <p>Explore our collection and find a book you’ll love.</p>
            </header>

            <div className="all-books-controls">
                <label className="all-books-search">
                    <span className="sr-only">Search books by title or author</span>
                    <input
                        type="search"
                        placeholder="Search by title or author..."
                        value={searchTerm}
                        onChange={(e) =>
                            setSearchParams(
                                e.target.value ? { q: e.target.value } : {},
                                { replace: true }
                            )
                        }
                    />
                </label>

                <div className="all-books-categories" aria-label="Book categories">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            className={`all-books-category ${selectedCategory === category ? "is-active" : ""}`}
                            onClick={() => setSelectedCategory(category)}
                            aria-pressed={selectedCategory === category}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            <section className="all-books-grid" aria-live="polite">
                {filteredBooks.length > 0 ? (
                    filteredBooks.map((book) => (
                        <BookCard key={book.id} book={book} addToCart={addToCart} />
                    ))
                ) : (
                    <div className="no-books">
                        <p>No books match your search or selected category.</p>
                        <span>Try another title, author, or filter.</span>
                    </div>
                )}
            </section>
        </main>
    );
}

export default Books;