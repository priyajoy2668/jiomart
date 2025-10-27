import React from 'react'
import realmeImg from '../assets/images/realme.webp';
import readmiImg from '../assets/images/redmi.webp'
import samsungImg from '../assets/images/samsung.webp'

import '../styles/electronics.css'


function Electronics() {
  return (
    <div className='main'>
      <div className='list'>
        <h2> my lists & offers</h2>
        <div className='image_row'>
            <div className='image'>
              <img src={readmiImg} alt="" />
                  <h3>Redmi A4 5G 128 GB, 4GB RAM, Purple, Mobile Phone</h3>
    <h3> ₹ 9999.00</h3>

    <div className='price-row'>
    <h4 class="discount"> ₹ 11999.00</h4>
    <span>22% OFF</span> </div>


            </div>
            <div className='image'>
              <img src={realmeImg} alt="" />
              <h3>Redmi A4 5G 128 GB, 4GB RAM, Purple, Mobile Phone</h3>
    <h3>₹ ₹9999.00</h3>
    <div className='price-row'>
    <h4 class="discount"> ₹ 11999.00</h4>
    <span>22% OFF</span> </div>


            </div>
            <div className='image'>
              <img src={samsungImg} alt="" style={{ width: "120px", height: "auto" }} />
                    <h3>Samsung Galaxy M05 4G, 4GB RAM, 64GB Storage,...</h3>
                      <h3>₹ 6399.00</h3>
                    <div className='price-row'>
                      <h4 > ₹ 9999.00</h4>
                      <span> 36% OFF</span> </div>

            </div>
        </div>
      </div>

    </div>
  )
}

export default Electronics;
