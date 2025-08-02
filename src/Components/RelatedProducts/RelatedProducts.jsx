import React from 'react'
import './RelatedProducts.css'
import Item from '../Item/Item'
import data_product from '../../assets/data'
const RelatedProducts = () => {
    return (
        <div className="relatedproducts">
            <h1>Related Products</h1>
            <hr />
            <div className="relatedproducts-items">
                {data_product.map(({ id, name, image, new_price, old_price }, i) => (
                    <Item
                        key={i}
                        id={id}
                        name={name}
                        image={image}
                        new_price={new_price}
                        old_price={old_price} />
                )
                )}
            </div>
        </div>
    )
}

export default RelatedProducts