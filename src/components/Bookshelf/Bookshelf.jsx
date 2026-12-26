import { Link } from "react-router-dom";
import BookCard from "../BookCard/BookCard";
import books from "../../data/books";
import "./Bookshelf.css";
import categoryIcons from "../Books/CategoryIcons";
const categories = [
    ["Fiction", "Stories that take you somewhere new."],
    ["Fantasy", "Discover extraordinary worlds."],
    ["Self-Development", "Ideas to help you grow."],
    ["Memoir", "Real lives and inspiring journeys."],
    ["Horror", "Stories to read with the lights on."],
["Crime", "Follow the clues."],
["Manga", "Art and adventure, panel by panel."],
["Romance", "Stories from the heart."],
];

const sections = [
    ["Bestsellers", books.filter((book) => book.isBestseller)],
    ["New Arrivals", books.filter((book) => book.isNewArrival)],
];

function Bookshelf({ addToCart }) {
    return (
        <div className="bookshelf">
            <section className="library-section">
                <h2>Browse by category</h2>
                <div className="category-grid">
                    {categories.map(([name, description]) => (
                        <Link key={name} to={`/books?category=${name}`} className="category-card">
                          {categoryIcons[name] ?? categoryIcons.default}
                        <h3>{name}</h3>
                            <p>{description}</p>
                        </Link>
                    ))}
                </div>
            </section>

            {sections.map(([title, list]) => (
                <section className="library-section" key={title}>
                    <h2>{title}</h2>
                    <div className="books">
                        {list.map((book) => (
                            <BookCard key={book.id} book={book} addToCart={addToCart} />
                        ))}
                    </div>
                </section>
            ))}
            <div className="view-all">
    <Link to="/books">View all books</Link>
</div>
        </div>
    );
}

export default Bookshelf;