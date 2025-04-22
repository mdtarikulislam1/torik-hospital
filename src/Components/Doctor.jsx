import React, { useEffect, useState } from 'react'
import Search from './Search'
// import { useLoaderData } from 'react-router'
import MainDoctor from './MainDoctor'

export default function Doctor() {
const[data,setData]= useState([])

  // const data = 
  useEffect(()=>{
    const getDoctor=async()=>{
      const res = await fetch('/Doctor.json')
      const data = await res.json()

    setData(data)
    }
    getDoctor()
  },[])
// console.log(data)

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
    </>
  )
}
