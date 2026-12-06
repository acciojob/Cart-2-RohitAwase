import React from 'react'
import {useContext} from 'react'
  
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

const Cart = () => {
  const { state, dispatch } = useContext(myContext)
  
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
