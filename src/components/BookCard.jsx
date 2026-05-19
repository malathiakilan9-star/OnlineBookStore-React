function BookCard({ book, addToCart }) {
  return (
    <div className="card">
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>₹ {book.price}</p>

      <button onClick={() => addToCart(book)}>
        Add to Cart
      </button>
    </div>
  );
}

export default BookCard;