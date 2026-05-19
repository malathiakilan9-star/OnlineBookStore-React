function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h2>🛒 Cart</h2>

      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <p>{item.title}</p>
          <p>₹ {item.price}</p>
          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹ {total}</h3>
    </div>
  );
}

export default Cart;