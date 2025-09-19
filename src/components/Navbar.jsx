import React from 'react'
import { Link } from 'react-router-dom'
import Home from '../views/Home'

const Navbar = () => {
  return (
    <div className='h-[80px] w-screen bg-black  z-100 absolute top-0 left-0  border-b-[1px] border-solid border-white/70 flex items-center justify-between pr-15 pl-20'>
          <div className='flex items-center gap-4'>
              <div className='h-[50px] w-[50px] rounded-full bg-black overflow-hidden'>
                  <img src="https://cdn.pixabay.com/photo/2022/01/30/13/33/github-6980894_1280.png" alt="logo" className='h-full w-full object-cover rounded-full'></img>
              </div>
              <h2 className='text-white text-3xl font-bold ' >GitFinder</h2>
          </div>
          <div className='flex items-center gap-10'>
             <Link to={Home} className='text-white text-xl font-bold hover:text-white/75 cursor-pointer'>Home</Link>
             <Link to={Home} className='text-white text-xl font-bold bg-gradient-to-b from-blue-500 to-purple-600 h-[40px] w-[100px] flex items-center justify-center gap-2 rounded-[10px] shadow-sm shadow-blue-500 hover:bg-blue-500 hover:text-blue-100 cursor-pointer' ><i className="fa-solid fa-right-to-bracket"></i>Login</Link>
          </div>
    </div>
  )
}

export default Navbar
