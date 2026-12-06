import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, dispatch } = useContext(CartContext);

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-container">
      <h2>Your Shopping Cart</h2>

      {cart.length === 0 ? (
        <h3>Cart is currently empty</h3>
      ) : (
        <ul id="cart-items-list">
          {cart.map((item) => (
            <li key={item.id} className="cart-item">
              <div>
                <h3>{item.title}</h3>

                <p id={`cart-item-price-${item.id}`}>
                  Price: ₹{item.price}
                </p>

                <p>
                  Quantity:
                  <span id={`cart-amount-${item.id}`}>
                    {item.quantity}
                  </span>
                </p>

                <p>
                  Subtotal: ₹{item.price * item.quantity}
                </p>
              </div>

              <div className="actions">
                <button
                  id={`decrement-btn-${item.id}`}
                  onClick={() =>
                    dispatch({
                      type: "DECREMENT",
                      payload: item.id,
                    })
                  }
                >
                  -
                </button>

                <button
                  id={`increment-btn-${item.id}`}
                  onClick={() =>
                    dispatch({
                      type: "INCREMENT",
                      payload: item.id,
                    })
                  }
                >
                  +
                </button>

                <button
                  className="remove-btn"
                  onClick={() =>
                    dispatch({
                      type: "REMOVE",
                      payload: item.id,
                    })
                  }
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-footer">
        <h3 id="cart-total-amount">
          Total: ₹{totalAmount}
        </h3>

        <button
          id="clear-all-cart"
          onClick={() => dispatch({ type: "CLEAR" })}
        >
          Clear Cart
        </button>
      </div>
    </section>
  );
};

export default Cart;
