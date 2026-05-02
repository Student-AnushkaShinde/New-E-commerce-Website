import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } =
    useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart 🛒</h2>

      {cart.length === 0 ? (
        <p>No items added</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} style={{ marginBottom: "15px" }}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span> {item.qty} </span>
            <button onClick={() => increaseQty(item.id)}>+</button>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))
      )}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;