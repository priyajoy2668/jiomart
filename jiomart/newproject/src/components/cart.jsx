import React from 'react'
import empyImg from '../assets/images/emptycart.svg'
import '../styles/empty.css'
function Cart() {
  return (
    <div className='cart-box'>
      <h1>my cart</h1>
      <div className='emptycart'>
        <img src={empyImg} alt="" />
        <h3> Your Cart is Empty</h3>
        <p>Its's a nice day to but the items you saved for later!</p>
        <p>or <span>continue shopping</span></p>
      </div>
    </div>
  )
}

export default Cart
