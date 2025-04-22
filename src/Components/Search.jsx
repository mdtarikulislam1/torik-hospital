import React from 'react'

export default function Search() {
  return (
    <div className='flex flex-col justify-center items-center'>
        <h4 className='text-center font-bold text-2xl md:text-6xl'>Dependable Care, Backed by Trusted <br /> Professionals.</h4>
        <p className='text-center py-5 text-xl'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
        <div className='grid grid-cols-1 md:grid-cols-2 mb-8 mx-auto'>
            <input className='border px-20 md:px-32 py-2 rounded-3xl shadow-md md:mr-2 mb-4 shadow-gray-400' type="search" name="search" id="1" />
            <button className='font-semibold text-xl bg-blue-300 text-white rounded-2xl w-40 h-11 active:bg-blue-600 mx-auto sm:mx-0'>Search Now</button>
        </div>
    </div>
  )
}
