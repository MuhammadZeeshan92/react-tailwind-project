import React from 'react'
import logo from '../assets/logo2.png'

const Navbar = () => {
  return (
    <div className='z-10 fixed top-0 w-full h-20 bg-green-900 text-white flex justify-between items-center px-4'>
        <div>
            <img className="h-14 ml-4 rounded-4xl" src={logo} alt="logo" />
        </div>
        <div className='flex gap-8 text-lg cursor-pointer'>
            <p className='hover:text-emerald-700'>Home</p>
            <p>About</p>
            <p>Contact</p>
            <p>Experience</p>
            <p>Portfolio</p>
        </div>
    </div>
  )
}

export default Navbar