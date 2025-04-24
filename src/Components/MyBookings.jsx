import React, { useEffect, useState } from 'react'
import { deleteDoctor, getdoctors } from './LocalStorage'
import Chart from './Chart'
import NoaddCard from './NoaddCard'
// import { data } from 'react-router'


export default function MyBookings() {
  const [add,setAdd]=useState([])

useEffect(()=>{
  const savedDoctor = getdoctors()
  setAdd(savedDoctor)
},[])

const handleRemove=(doctor)=>{
const existingDoctor = deleteDoctor(doctor)
setAdd(existingDoctor)
}
  return (

    <>
    
    <div className='flex justify-center'>
      {
        add.length > 0 ? <Chart add={add}/> : <NoaddCard></NoaddCard>
      }
    </div>

    <div className='flex flex-col items-center w-11/12 lg:w-10/12 mx-auto pb-8'>
    {
        add.length > 0 ? <div className='text-center my-6 lg:my-14'>
        <h1 className='text-3xl font-semibold pb-2'>My Today Appointments</h1>
        <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
           </div> : ''
      }
      
      {
        add.map(d=> <div className='bg-white p-2 lg:p-8 rounded-lg w-full my-3 flex flex-col justify-between' key={d.id}>
        <div className='flex items-center justify-between border-dashed border-b pb-2 border-r-gray-400'>
          <div>
            <h3 className='font-semibold text-xl'>{d.name}</h3>
            <p className='text-gray-500'>{d.joggota}</p>
          </div>
          <div>
            <p className='text-gray-500'>Appoinment fee: {d.tk} taka+vat</p>
          </div>
        </div>
        <div className='flex justify-center mt-6'>
        <button onClick={()=>handleRemove(d)} className='border border-red-500 text-red-600 font-semibold text-xl w-full py-1 rounded-2xl active:text-white active:bg-red-600'>Cancel Apoinment</button>
        </div>

        </div>)
      }
    </div>
    
    </>
  )
}
