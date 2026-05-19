import { useState } from "react";
import { books } from "./data/books";
import Navbar from "./components/Navbar";
import BookList from "./components/BookList";
import Cart from "./components/Cart";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  // Add to cart
  const addToCart = (book) => {
    setCart([...cart, book]);
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Search filter
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <SearchBar search={search} setSearch={setSearch} />

      <div className="container">
        <BookList books={filteredBooks} addToCart={addToCart} />
        <Cart cart={cart} removeFromCart={removeFromCart} />
      </div>
    </div>
  );
}

export default App;