import React, { useEffect, useState } from 'react'
import Search from './Search'
import MainDoctor from './MainDoctor'
import Counter from './Counter';
export default function Doctor() {
const[data,setData]= useState([])

  useEffect(()=>{
    const getDoctor=async()=>{
      const res = await fetch('/Doctor.json')
      const data = await res.json()

    setData(data)
    }
    getDoctor()
  },[])

  return (
    <>
    {/* Search now */}
    <div className='flex flex-col justify-center shadow-2xl py-8 rounded-b-lg md:w-11/12 mx-auto bg-gray-50'>
    <Search></Search>
    <div className='grid grid-cols-1 sm:grid-cols-2 mx-auto'>
        <img className='w-60 mb-2 sm:mr-2 h-60 sm:w-[400px] sm:h-72 rounded-md' src="https://i.ibb.co.com/XxxTHV12/shutterstock-786971899-scaled.jpg" alt="" />
        <img className='w-60 h-60 sm:w-[400px] sm:h-72 rounded-md' src="https://i.ibb.co.com/Zpz9GqrD/gettyimages-1312706413-612x612.jpg" alt="" />
    </div>
    </div>
    {/* mainsection */}
     <div>
      <MainDoctor data={data}/>
     </div>
     <h3 className='text-center font-bold text-2xl py-3'>We Provide Best Medical Services</h3>
     <p className='text-center pb-10'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
     <div className='flex justify-center'>
      {/* <h3 className='font-bold text-2xl text-center'>We Provide Best Medical Services</h3> */}
     <Counter/>
     </div>
    </>
  )
}
