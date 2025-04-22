import React, { useEffect, useState } from 'react'
import DoctorCard from './DoctorCard'

export default function MainDoctor({data}) {
    // console.log(data)
const [view,setView]=useState([])
const [viewAll,setViewAll]=useState(false)
useEffect(()=>{
  if(viewAll){
    setView(data)
  }
  else{
    setView(data.slice(0,6))
  }
}, [data,viewAll])
// console.log(view)
  return (
    <div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-4 lg:w-8/12 mx-auto'>
   {
    view?.map(man=>(
        <DoctorCard key={man.id} doctor={man}/>
        
    ))
   }
   
    </div>
    <div onClick={()=>{
      setViewAll(all=>!all)
      if(viewAll){
        window.scrollTo(0,0)
      }
    }} className='flex justify-center'>
    <button className='bg-blue-300 active:bg-blue-700 active:text-white text-black py-2 px-8 rounded-2xl my-10'>{viewAll?'View less Doctors':'All Doctors'}</button>
    </div>
    </div>
  )
}
