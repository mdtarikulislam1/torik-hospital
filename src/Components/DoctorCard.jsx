import React from 'react'
import { Link } from 'react-router'
import Details from './Details'
export default function DoctorCard({doctor}) {

const {img,experiance,joggota,name,reg,id}=doctor

  // console.log(doctor)
  return (
    <div className='mx-auto bg-white shadow-2xl p-6 rounded-2xl'>
      <img className='w-64 h-52 rounded-2xl shadow-2xl' src={img} alt="image" />
      <div className='flex justify-between items-center py-4 gap-2'>
        <p className='bg-green-100 font-bold py-1 px-3 rounded-2xl border border-green-300 text-green-700 '>Available</p>
        <p  className='bg-blue-100 font-bold py-1 px-3 rounded-2xl border border-blue-300 text-blue-700 '>{experiance}</p>
      </div>
      <h3 className='font-semibold text-xl'>{name}</h3>
      <h4 className='text-lg text-gray-500 py-2 border-dashed border-b '>{joggota}</h4>
        <h4 className='py-2 text-gray-400'>{reg}</h4>
        <Link to={`/details/${id}`}><h4 className='text-center bg-blue-100 py-1 rounded-2xl active:bg-blue-500 active:text-white border border-blue-400 '>View Details</h4></Link>
    </div>
  )
}
