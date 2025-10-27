import React, { useState } from 'react'
import festive_firstImg from "../assets/images/festive_first.webp"
import cablesImg from "../assets/images/cables.webp"
import infinixImg from "../assets/images/infinix.webp"
import iphoneImg from "../assets/images/iphone.webp"
import iphone16eImg from "../assets/images/iphone16e.webp"
import '../styles/festive.css'

const images = [cablesImg, infinixImg, iphone16eImg, iphoneImg];

function Festive() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 3 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= images.length - 3 ? 0 : prev + 1
    );
  };

  return (
    <div>
      
      <div className='fest'>
        <img src={festive_firstImg} alt="Festive Banner" />
      </div>

      
      <div className='festive-carousel'>
        <div
          className='festive-inner'
          style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
        >
          {images.map((src, index) => (
            <div className="festive-item" key={index}>
              <img src={src} alt={`Slide ${index}`} />
            </div>
          ))}
        </div>

        
        <button className="festive-btn left" onClick={prevSlide}>❮</button>
        <button className="festive-btn right" onClick={nextSlide}>❯</button>

        
        <div className="festive-dots">
          {images.slice(0, images.length - 2).map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Festive;
