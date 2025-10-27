import React, { useState, useRef } from 'react';
import { Routes, Route, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faMagnifyingGlass, faListUl, faShoppingCart, faCircleUser, 
  faChevronDown, faLocationDot, 
  faCircleChevronLeft, faCircleChevronRight 
} from '@fortawesome/free-solid-svg-icons';

import jiomart_logoImg from './assets/images/jiomart_logo.png';
import jioutsavImg from "./assets/images/jioutsav.webp";
import everydayImg from "./assets/images/everyday.webp";
import electronicsImg from "./assets/images/electronics.webp";
import iphoneandmoreImg from "./assets/images/iphoneandmore.webp";
import FashionImg from "./assets/images/fashion.webp";
import groceriesImg from './assets/images/groceries.webp';

import './App.css';

import Electronics from './components/electronics';
import Festive from './components/festive';
import Everyday from './components/everyday';
import Iphones from './components/iphones';
import Fashion from './components/fashion';
import Cart from './components/cart';
import Signin from './components/signin';
import Groceries from './components/groceries';
import Footer from './components/footer';
function App() {
  const locations = useLocation();
  const hideFooterPages = ['/signin' , '/cart']
  const navigate = useNavigate();
  const location = useLocation(); // to get current path
  const [open, setOpen] = useState(false);
  const scrollRef = useRef(null);

  const scrollLeft = () => scrollRef.current.scrollBy({ left: -200, behavior: "smooth" });
  const scrollRight = () => scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });

  // Show full layout only on pages other than /cart and /signin
  const showFullLayout = !( location.pathname === "/signin");

  return (
    <div className="navi">
      {showFullLayout && (
        <>
          {/* Header */}
          <div className="head">
            <img src={jiomart_logoImg} alt="logo" width={35} />
            <h1>JioMart</h1>

            {/* Search */}
            <div className="search">
              <FontAwesomeIcon icon={faMagnifyingGlass} size="lg" className="icon_left" />
              <input type="text" placeholder="Search in JioMart" />
              <button className="icon_btn">
                <FontAwesomeIcon icon={faListUl} />
              </button>
            </div>

            {/* Cart / Sign In */}
            <div className="cart">
              <button className="shoppingcart" onClick={() => navigate("/cart")}>
                <FontAwesomeIcon icon={faShoppingCart} />
              </button>
              <button className="carts" onClick={() => navigate("/signin")}>
                <FontAwesomeIcon icon={faCircleUser} /> Sign In
              </button>
            </div>
          </div>

          {/* Delivery Section */}
          <div className="delivery">
            <button className="del" onClick={() => setOpen(!open)}>
              Scheduled delivery to: Eranakulam ,682008 <FontAwesomeIcon icon={faChevronDown} />
            </button>
            {open && (
              <div className='popup-overlay' onClick={() => setOpen(false)}>
                <div className="popup" onClick={e => e.stopPropagation()}>
                  <h1>Select a delivery location</h1>
                  <h6>Sign in or set delivery location to see product availability, offers and discounts.</h6>
                  <button>Sign in to select address</button>
                  <p><FontAwesomeIcon icon={faLocationDot} /> Enter a pincode</p>
                  <p><FontAwesomeIcon icon={faLocationDot} /> Detect My Location</p>
                </div>
              </div>
            )}
          </div>

          {/* Scrollable Navigation */}
          <div className="navg">
            <button className="scroll-btn left" onClick={scrollLeft}>
              <FontAwesomeIcon icon={faCircleChevronLeft} size="2x" />
            </button>

            <nav className="navigation" ref={scrollRef}>
              <NavLink to="/" className="navimg">
                <img src={jioutsavImg} alt="" className="navicon" />
                <p>Festive First</p>
              </NavLink>
              <NavLink to="/everyday" className="navimg">
                <img src={everydayImg} alt="" className="navicon" />
                <p>Everyday Essentials</p>
              </NavLink>
              <NavLink to="/electronics" className="navimg">
                <img src={electronicsImg} alt="" className="navicon" />
                <p>Electronics</p>
              </NavLink>
              <NavLink to="/iphones" className="navimg">
                <img src={iphoneandmoreImg} alt="" className="navicon" />
                <p>IPhones & More</p>
              </NavLink>
              <NavLink to="/fashion" className="navimg">
                <img src={FashionImg} alt="" className="navicon" />
                <p>Fashion</p>
              </NavLink>
              <NavLink to="/groceries" className="navimg">
                <img src={groceriesImg} alt="" className="navicon" />
                <p>Groceries</p>
              </NavLink>
            </nav>

            <button className="scroll-btn right" onClick={scrollRight}>
              <FontAwesomeIcon icon={faCircleChevronRight} size="2x" />
            </button>
          </div>
          
        </>
      )}

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Festive />} />
        <Route path="/everyday" element={<Everyday />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/iphones" element={<Iphones />} />
        <Route path="/fashion" element={<Fashion />} />
        <Route path="/groceries" element={<Groceries />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>
          {!hideFooterPages.includes(location.pathname) && <Footer/>}
    </div>
  );
}

export default App;
