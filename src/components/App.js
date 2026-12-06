import React from "react";
import { createContext, useReducer } from "react";
import Cart from "./Cart";

export const CartContext = createContext();

const App = () => {
  const initialCart = [
  { id: 1, title: "iPhone 15", price: 70000, quantity: 1 },
  { id: 2, title: "MacBook Air", price: 100000, quantity: 2 },
  { id: 3, title: "Headphones", price: 2000, quantity: 1 },
];

  const cartReducer = (state, action) => {
    switch (action.type) {
      case "INCREMENT":
        return state.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      case "DECREMENT":
        return state
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0);
      case "REMOVE":
        return state.filter((item) => item.id !== action.payload);
      case "CLEAR":
        return [];
      default:
        return state;
    }
  };

  const { cart, dispatch } = useReducer(cartReducer, initialCart);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      <div id="main">
        <Navbar />
        <Cart />
      </div>
    </CartContext.Provider>
  );
};

export default App;
