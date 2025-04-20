import React from 'react'
import { Link, NavLink } from 'react-router'
import { ImFacebook2 } from "react-icons/im";
import { FaFacebookMessenger } from "react-icons/fa";
import { AiFillYoutube } from "react-icons/ai";




export default function Footer() {
  return (
    <footer>
        <div className='flex items-center gap-4 justify-center'>
        <img className='w-8' src="https://i.ibb.co.com/x8Ms2WJb/logo.png" alt="Logo" />
        <h3 className='text-xl font-semibold text-center'>Torik Hospital</h3>
     </div>
     <div className='flex gap-4 items-center my-4 justify-center'>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/'>Home</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/mybookings'>My-Bookings</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/blogs'>Blogs</NavLink>
        <NavLink className={({isActive})=>isActive?'font-semibold  border-b-2 border-black pb-1':''} to='/contacts'>Contact Us</NavLink>
     </div>
     <div className='flex gap-4 justify-center items-center'>
        <Link to='https://i.ibb.co.com/x8Ms2WJb/logo.png'><ImFacebook2  size={30}/></Link>
        <Link to='https://i.ibb.co.com/x8Ms2WJb/logo.png'><FaFacebookMessenger  size={30}/></Link>
        <Link to='https://i.ibb.co.com/x8Ms2WJb/logo.png'><AiFillYoutube  size={40}/></Link>
     </div>
    </footer>
  )
}
