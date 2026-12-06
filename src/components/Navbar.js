import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h2>MyCart</h2>

      <div className="cart-icon">
        🛒 Cart
        <span id="nav-cart-item-count">{totalItems}</span>
      </div>
    </nav>
  );
};

export default Navbar;
