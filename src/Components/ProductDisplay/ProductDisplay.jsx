import React, { useContext } from 'react'
import star from "../../assets/star_icon.png"
import star_dull from '../../assets/star_dull_icon.png'
import "./ProductDisplay.css"
import { ShopContext } from '../../Context/ShopContext'

const ProductDisplay = (props) => {
  const { product } = props;
  const { addTocart } = useContext(ShopContext)
  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" height='150px' />
          <img src={product.image} alt="" height='150px' />
          <img src={product.image} alt="" height='150px' />
          {/* <img src={product.image} alt="" height='150px' /> */}
        </div>
        <div className="productdisplay-img">
          <img className="productdisplay-main-img" src={product.image} height='300px' />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-star">
          <img src={star} alt="" height="20px" />
          <img src={star} alt="" height="20px" />
          <img src={star} alt="" height="20px" />
          <img src={star} alt="" height="20px" />
          <img src={star_dull} alt="" height="20px" />
          <p>(130)</p>
        </div>
        <div className="productdisplay-prices">
          <div className="productdisplay-price-old">
            ${product.old_price}
          </div>
          <div className="productdisplay-price-new">
            ${product.new_price}
          </div>
        </div>
        <div className="productdisplay-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem laboriosam voluptatem blanditiis tenetur eligendi quae debitis expedita! Dicta laborum, atque blanditiis iure natus reprehenderit sapiente ducimus consectetur nemo, cumque earum?
        </div>
        <div className="productdisplay-size">
          <h1>Select Size</h1>
          <div className="productdisplay-sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>
        <button onClick={() => { addTocart(product.id) }}>Add to Cart</button>
        <div className="productdisplay-category">
          <span>Category:<span>Women,T-Shirt,Crop Top</span></span>
        </div>
        <div className="productdisplay-category">
          <span>Tags:<span>Modern,Latest,trend Shorts</span></span>
        </div>
      </div>
    </div>
  )
}

export default ProductDisplay