import React from 'react'
import './Bredcrums.css'
import arrow from "../../assets/arrow_icon.png"

const Bredcrums = (props) => {
  const { product } = props;
  return (
    <div className="bredcrums">
      Home <img src={arrow} alt="" height='10px' />
      Shop <img src={arrow} alt="" height='10px' />
      {product.category}<img src={arrow} alt="" height='10px' />
      {product.name}
    </div>

  )
}

export default Bredcrums

// time 2.46