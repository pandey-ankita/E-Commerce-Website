import React, { useContext } from 'react'
import './CartItems.css'
import { ShopContext } from '../../Context/ShopContext'
import remove_icon from './../../assets/remove.webp'
const CartItem = () => {
    const { getTotalcartAmount, all_product, cartItems, removeFromcart } = useContext(ShopContext)
    return (
        <div className="cartitem">
            <div className="cartitem-format-main">
                <p>Product</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr />
            {all_product.map((e) => {
                if (cartItems[e.id] > 0) {
                    return <> <div className="cartitem-format cartitem-format-main">
                        <img src={e.image} alt="" height="100px" />
                        <p>{e.name}</p>
                        <p>${e.new_price}</p>
                        <button className='cartitem-quantity'>
                            {cartItems[e.id]}
                        </button>
                        <p>{e.new_price * cartItems[e.id]}</p>
                        <img src={remove_icon} alt="" height="20px"
                            onClick={() => removeFromcart(e.id)} />
                    </div>
                        <hr />
                    </>
                }
                return null;
            })}
            <div className="cartitem-down">
                <div className="cartitem-total">
                    <h1>Cart Totals</h1>
                    <div className="cartitem-total-item">
                        <p>Subtotal</p>
                        <p>${getTotalcartAmount()}</p>
                    </div>
                    <hr />
                    <div className="cartitem-total-item">
                        <p>Shipping  Fee</p>
                        <p>Free</p>
                    </div>
                    <hr />
                    <div className="cartitem-total-item">
                        <p>Total</p>
                        <p>${getTotalcartAmount()}</p>
                    </div>
                    <button>PROCEED TO CHECKOUT</button>
                </div>

                <div className="cartitem-promocode">
                    <p>If you have a promp code,Enter it here</p>
                    <div className="cartitem-promobox">
                        <input type="text" placeholder="promo code" name="" id="" />
                        <button>Submit</button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default CartItem