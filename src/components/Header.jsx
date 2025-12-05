import React from 'react'
import { Link } from 'react-router-dom'
const Header = () => {
  return (
    <div className='flex gap-5 bg-black text-white text-4xl p-3'>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
    </div>
  )
}

export default Header