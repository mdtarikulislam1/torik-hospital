import React from 'react'
import { Link } from 'react-router'

export default function ContactsUs() {
  return (
    <div className='flex flex-col min-h-[calc(100vh-302px)] justify-center items-center'>
      <div className='bg-white p-3 lg:p-8 rounded-lg shadow-2xl'>
        <img className='rounded-lg' src="https://i.ibb.co.com/tPFgYhgw/images-6.jpg" alt="Error Image" />
      </div>
      <div>
        <h2 className='text-3xl text-red-400 font-semibold text-center'>404 page not found</h2>
        <h3 className='text-center py-2'>Oops the page you're Looking for doesn't exist.</h3>
        <div className='flex justify-center my-3'>
        <Link className='text-lg font-semibold bg-amber-500 px-5 py-1 rounded-lg active:text-white' to='/'>Go to Home</Link>
        </div>
      </div>
    </div>
  )
}
