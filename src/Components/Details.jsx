import React from 'react'
import { useLoaderData, useParams } from 'react-router'
import { addDoctor } from './LocalStorage'
export default function Details() {

    const detail = useLoaderData()
    const {id} = useParams()
    const singledoctor = detail.find(doctors=>doctors.id===parseInt(id))
   const {img,joggota,name,reg,fee,workingarea,at}=singledoctor||{}
   const doctorAvailability = typeof at === 'string' ? at.split(' ') : [];


const handledoctor =()=>{

  addDoctor(singledoctor)
}


  return (
    <div className='flex justify-center items-center bg-gray-100'>
    <div className='lg:w-10/12 w-11/12'>
  <div className='bg-white my-10 rounded-lg py-4 px-2 lg:p-10 text-center'>
<h2 className='lg:text-5xl text-3xl pb-4 font-semibold text-center '>Doctor Details</h2>
<p className='text-lg text-gray-500'>A doctor is a trained medical professional responsible for diagnosing and treating illnesses. They use their medical knowledge to understand a patient's condition by examining symptoms, analyzing medical history, and sometimes ordering tests. Doctors provide treatments through medications, therapies, or procedures, and they often give advice on how to stay healthy and prevent future illnesses.

</p>
  </div>
   <div className='flex justify-center bg-white w-full my-10 rounded-2xl'>
   <div className='grid grid-cols-1 lg:grid-cols-2 p-5 rounded-lg lg:p-16 gap-4'>
    <img className='w-80 rounded-lg lg:h-72 lg:w-96 mb-3 lg:mb-0' src={img} alt="Doctor image" />
   <div>
    <h4 className='font-semibold text-2xl'>{name}</h4>
    <p className='text-gray-500 py-2'>{joggota}</p>
    <p className='text-lg text-gray-500'>Working at</p>
    <h4 className='font-semibold text-xl'>{workingarea}</h4>
    <p className='text-gray-500 py-2'>{reg}</p>
    <p className='text-blue-600 font-semibold pb-8'>Consultation Fee:  {fee}</p>
    <div>
    {
        doctorAvailability.map((day, index) => <button key={index} className="bg-amber-100 py-1 px-4 text-amber-600 border border-amber-500 mr-1 lg:mr-6 rounded-lg my-2">{day}</button>)
    }
</div>
   </div>
   </div>
   </div>
   <div className='bg-white my-10 rounded-2xl p-8'>
 <div className='w-full'>
    <h4 className='text-xl font-bold border-dashed border-b pb-2 text-center'>Book an Appointment</h4>
    <div className='flex justify-between border-dashed border-b py-2 items-center'>
        <p className='font-semibold'>Availability</p>
        <p className='bg-green-100 py-1 px-4 rounded-lg
        border border-green-600 text-green-700'>Doctor Available Today</p>
    </div>
    <p className='font-bold text-center py-4'>Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>
    <div className='w-full bg-blue-700 py-1 rounded-2xl text-white active:bg-blue-200 active:text-black font-bold text-xl text-center'>
    <button onClick={handledoctor}>Book Appointment Now</button>
    </div>
 </div>
   </div>
    </div>
        
    </div>
  )
}
