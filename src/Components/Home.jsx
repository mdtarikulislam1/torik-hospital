import React from 'react'
import Navber from './Navber'
import { Outlet } from 'react-router'
import Footer from './Footer'

export default function Home() {
  return (
    <>
    <Navber/>
   <div className='min-h-screen'>
   <Outlet/>
   </div>
   <div  className='flex justify-center my-8'> <Footer/></div>
    
    </>
  )
}
