import React from 'react'
import { Link } from 'react-router'

export default function NoaddCard() {
  return (
    <div className='my-8 text-center min-h-[calc(100vh-400px)] flex flex-col justify-center items-center'>
        <h2 className='text-3xl font-bold'>You have not booked any apoinment</h2>
        <p className='py-4'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
        <Link to='/'><button  className='bg-blue-50 py-1 px-8 text-xl font-semibold rounded-lg border border-blue-600 active:bg-blue-600'>Go Bokked</button></Link>

    </div>
  )
}
