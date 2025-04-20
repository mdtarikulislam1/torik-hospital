import React from 'react'
import { NavLink } from 'react-router'

export default function Navber() {
  return (
    <nav className='flex justify-between w-10/12 mx-auto my-8'>

     <div className='flex gap-2 items-center'>
        <img className='w-8' src="https://i.ibb.co.com/x8Ms2WJb/logo.png" alt="Logo" />
        <h3 className='text-xl font-semibold'>Torik Hospital</h3>
     </div>
     <div className='flex gap-4 items-center'>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/'>Home</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/mybookings'>My-Bookings</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/blogs'>Blogs</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/contacts'>Contact Us</NavLink>
     </div>
     <div>
        <button className='text-white bg-blue-600 py-2 px-4 rounded-2xl'>Emergency</button>
     </div>

    </nav>
  )
}
