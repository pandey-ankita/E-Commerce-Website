import React from 'react'
import './Offer.css'
import exclusive from '../../assets/exclu.webp'
const Offer = () => {
  return (
    <div className='offer'>
        <div className="offer-left">
            <h1>Exclusive</h1>
            <h1>Offers for You</h1>
            <p>ONLY ON BEST SELLERS PRODUCTS</p>
            <button>Check Now</button>
        </div>
        <div className="offer-right">
            <img src={exclusive} alt=""  />
        </div>
    </div>
  )
}

export default Offer