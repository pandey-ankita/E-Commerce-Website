import React from 'react'
import './NewLetter.css'

const NewLetter = () => {
  return (
    <div className='newletter'>
        <h1>Get Eclusive Offer on Your Email</h1>
        <p>Subscribe to our NewLetter and stay  updated</p>
    <div>
        <input type="email"  placeholder='Your Email id'/>
        <button>Subscribe</button>
    </div>
    </div>

  )
}

export default NewLetter