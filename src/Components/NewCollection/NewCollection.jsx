import React from 'react'
import './NewCollection.css'
import new_collection from '../../assets/newcollections'
import Item from '../Item/Item'

const NewCollection = () => {
  return (
    <div className='NewCollection'>
        <h1>New Collection</h1>
        <hr />
        <div className="collection">
            {new_collection.map(({id,name,image,new_price,old_price},i)=>(
         <Item
         key = {i}
                id = {id}
                name={name}
        image={image}
        new_price={new_price}
        old_price={old_price}/>
            )
            )}
        </div>
    </div>
  )
}

export default NewCollection