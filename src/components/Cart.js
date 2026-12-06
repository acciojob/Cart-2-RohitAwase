import React from 'react'
import {useContext} from 'react'
import { MyContext } from './App'
  
const Cart = ({products}) => {
  const [state, dispatch] = useContext(MyContext)

  return (
    <div>
      {products.map((product) => ( 
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>${product.price.toFixed(2)}</p>
          <button onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}>Add to Cart</button>
        </div>
      ))} 
    </div>
  )
}

export default Cart
