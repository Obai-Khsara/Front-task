import React from 'react'
import { CiMenuBurger } from "react-icons/ci";


const Header = ({setShowMenu}) => {
  return (
    <div className='flex justify-between items-center p-5 bg-gray-500 text-white'
      data-aos="fade-down" data-aos-delay="400">
      <h1 className='text-2xl' data-aos="fade-left" data-aos-delay="800"
        ><span className='text-black'>Company</span>-Task
      </h1>
      <ul className='justify-between items-center gap-7 hidden md:flex'
        data-aos="fade-right" data-aos-delay="800">
        <li className='cursor-pointer'>Home</li>
        <li className='bg-amber-300 p-2 rounded-2xl cursor-pointer'>About</li>
        <li className='cursor-pointer'>Services</li>
        <li className='cursor-pointer'>Contact</li>
      </ul>
      <div className='block md:hidden'>
        <button className='text-2xl cursor-pointer'
        onClick={()=>{setShowMenu(true)}}>
          <CiMenuBurger />
        </button>
      </div>
    </div>
  )
}

export default Header