import React from 'react'
import { NavLink } from 'react-router'

export default function Navber() {
  return (
   
    <nav className='flex justify-between sm:w-10/12 mx-auto my-8'>

<div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost sm:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/'>Home</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/mybookings'>My-Bookings</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/blogs'>Blogs</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/contacts'>Contact Us</NavLink>
      </ul>
    </div>

     <div className='flex gap-2 items-center'>
        <img className='w-8' src="https://i.ibb.co.com/x8Ms2WJb/logo.png" alt="Logo" />
        <h3 className='text-xl font-semibold'>Torik Hospital</h3>
     </div>
     <div className=' gap-4 items-center hidden sm:flex'>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/'>Home</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/mybookings'>My-Bookings</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/blogs'>Blogs</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/contacts'>Contact Us</NavLink>
     </div>
     <div>
        <button className='text-white bg-blue-600 py-2 px-6 rounded-3xl hidden md:flex'>Emergency</button>
     </div>

    </nav>
  )
}
