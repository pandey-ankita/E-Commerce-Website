import React, { useContext } from 'react'
import '../CSS/ShopCategory.css'
import {ShopContext} from '../Context/ShopContext'
import dropDown from '../assets/dropdown_icon.png'
import Item from '../Components/Item/Item'
const ShopCategory = (props) => {
  const {all_product} = useContext(ShopContext)
  return (
    <div className='shopcategory'>
      <img className= 'shopcategory-banner' src={props.banner} alt="" />
      <div className="shopcategory-index">
        <p>
          <span>Showing 1-12</span> outof 40 products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropDown} alt=""  height='20px' /> 
        </div>
      </div>
      <div className="shopcategory-product">
        {all_product.map((item,i)=>{
          const {id,name,image,new_price,old_price} = item
          if(props.category === item.category){
            return(
            <Item
         key = {i}
                id = {id}
                name={name}
        image={image}
        new_price={new_price}
        old_price={old_price}/>
            )
          }
          return null;
        })}
      </div>
      <div className="shopcategory-loadmore">
        Explore More
      </div>
    </div>
  )
}

export default ShopCategory