import React from 'react';
import jiomart_logoImg from '../assets/images/jiomart_logo.png'; 
import googleplayImg from '../assets/images/googleplay.svg';
import iosiconImg from '../assets/images/iosicon.svg'; 
import '../styles/footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-sections">
        <div className="footer-column">
          <h4>All Categories</h4>
          <ul>
            <li>Grocery</li>
            <li>Electronics</li>
            <li>Fashion</li>
            <li>Home & Lifestyle</li>
            <li>Premium Fruits</li>
            <li>Books</li>
            <li>Furniture</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Popular Categories</h4>
          <ul>
            <li>Biscuits, Drinks & Packaged Foods</li>
            <li>Fruits & Vegetables</li>
            <li>Cooking Essentials</li>
            <li>Dairy & Bakery</li>
            <li>Personal Care</li>
            <li>Beauty</li>
            <li>Home</li>
            <li>Mom & Baby Care</li>
            <li>School, Office & Stationery</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Customer Account</h4>
          <ul>
            <li>My Account</li>
            <li>My Orders</li>
            <li>Wishlist</li>
            <li>Delivery Addresses</li>
            <li>JioMart Wallet</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Help & Support</h4>
          <ul>
            <li>About Us</li>
            <li>FAQ</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>E-waste Policy</li>
            <li>Cancellation & Return Policy</li>
            <li>Shipping & Delivery Policy</li>
            <li>AC Installation by resQ</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Contact Us</h4>
          <p>WhatsApp us: 70003 70003</p>
          <p>Call us: 1800 890 1222</p>
          <p>8:00 AM to 8:00 PM, 365 days</p>
          <p>
            Should you encounter any bugs, glitches, lack of functionality, delayed deliveries, billing errors or other problems on the website.
          </p>
          <h4>Download the app</h4>
          <div className="app-icons">
            <img src={googleplayImg} alt="Google Play" />
            <img src={iosiconImg} alt="App Store" />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <img src={jiomart_logoImg} alt="JioMart" className="footer-logo" />
        <p>© 2025 All rights reserved. Reliance Retail Ltd.</p>
        <p>Best viewed on Microsoft Edge 81+, Mozilla Firefox 75+, Safari 5.1.5+, Google Chrome 80+</p>
      </div>
    </footer>
  );
}

export default Footer;
