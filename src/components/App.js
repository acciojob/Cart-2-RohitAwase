import React from 'react'
import { createContext, useReducer } from 'react'
import Cart from './Cart'

const myContext = createContext()

const App = () => {

  const { state, dispatch } = useReducer(reducer, initialState)
  const reducer = (state, action) => {
    switch (action.type) {
      case 'ADD_TO_CART':
        return { ...state, cart: [...state.cart, action.payload] }
      default:
        return state
    }
  }
  
  return (
    <myContext.Provider value={{ state, dispatch }}>
      <Cart />
    </myContext.Provider>
  );
}

export default App

