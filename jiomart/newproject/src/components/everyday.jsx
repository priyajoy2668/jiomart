import React from 'react'
import lampoilImg from '../assets/images/lampoil.webp';
import agarbattiImg from '../assets/images/agarbatti.webp';
import camphorImg from '../assets/images/camphor.webp';
import dryfruitsImg from '../assets/images/dryfruits.webp';
import edibleImg from '../assets/images/edibleoil.webp';
import gheeImg from '../assets/images/ghee.webp';
import dalImg from '../assets/images/dal.webp';
import basmatiImg from'../assets/images/basmati.webp';
import masalaImg from '../assets/images/masala.webp';
import laternsImg from '../assets/images/lanterns.webp';
import prayerImg from '../assets/images/prayer.webp';
import dhoopImg from '../assets/images/dhoop.webp';





import '../styles/everyday.css'

function Everyday() {
  return (
    <div className='boxes'> 

      
      <div className='imagess'>
        <h2>Pooja Needs</h2>
        <div className='essentials'>
          <div className='pooja'>
            <img src={lampoilImg} alt="lamp oil" />
            <h3>Lamp Oil</h3>
          </div>

          <div className='pooja'>
            <img src={agarbattiImg} alt="agarbatti" />
            <h3>Agarbatti</h3>
          </div> 

          <div className='pooja'>
            <img src={camphorImg} alt="camphor" /> 
            <h3>Camphor</h3>    
          </div>

          <div className='pooja'>
              <img src={dhoopImg} alt="Dhoop" />
              <h3>Dhoop</h3>
          </div>

          <div className='pooja'>
            <img src={prayerImg} alt="" />
            <h3>Prayer Implements</h3>
          </div>

          <div className='pooja'>
            <img src={laternsImg} alt="" />
            <h3>Lanterns</h3>
          </div>
        </div>
      </div>

      <div className='imagess'>
        <h2>Cooking Essentials</h2>
        <div className='essentials'>
          <div className='pooja'>
            <img src={dryfruitsImg} alt="dry fruits" />
            <h3>Dry Fruits</h3>
          </div>

          <div className='pooja'>
            <img src={edibleImg} alt="edible oil" />
            <h3>Edible Oil</h3>
          </div>

          <div className='pooja'>
            <img src={gheeImg} alt="ghee" />
            <h3>Ghee</h3>
          </div>


          <div className='pooja'>
            <img src={dalImg} alt="" />
            <h3>Dal</h3>
          </div>

          <div className='pooja'>
            <img src={masalaImg} alt="" />
            <h3>masala</h3>
          </div>

          <div className='pooja'>
            <img src={basmatiImg} alt="" />
            <h3>basmati</h3>
          </div>


        </div>
      </div>

    </div>
  )
}

export default Everyday;
