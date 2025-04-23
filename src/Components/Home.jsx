import React from 'react'
import Navber from './Navber'
import { Outlet } from 'react-router'
import Footer from './Footer'

export default function Home() {
  
  return (
    <>
    <Navber/>
    <div className='min-h-[calc(100vh-302px)] bg-gradient-to-b from-white to-gray-200  '>
   <Outlet/>
   </div>
   <div  className='flex justify-center my-8'> <Footer/></div>
    
    </>
  )
}
