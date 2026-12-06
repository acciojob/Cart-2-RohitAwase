import React from 'react'
import { createContext, useReducer } from 'react'
import Cart from './Cart'

export const MyContext = createContext()
const products = [
  {
    id: 1,
    name: "Product 1",
    price: 10,
  },
  {
    id: 2,
    name: "Product 2",  
    price: 20,
  },
  {
    id: 3,
    name: "Product 3",
    price: 30,
  },
];


const App = () => {

  const initialState = []
  const reducer = (state, action) => {
    switch (action.type) {
      case 'ADD_TO_CART':
          return [...state, action.payload]        
      default:
        return state
    }
  }
  const { state, dispatch } = useReducer(reducer, initialState)

  return (
    <MyContext.Provider value={{ state, dispatch }}>
      <Cart products={products} />
    </MyContext.Provider>
  );
}

export default App

