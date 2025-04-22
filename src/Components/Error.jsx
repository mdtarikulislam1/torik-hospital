import React from 'react'
import { Link, useNavigate } from 'react-router'
// import { Link } from 'react-router'


export default function ErrorPage() {

  const navigate = useNavigate()
  return (
    <div className='flex flex-col justify-center items-center h-screen'>
      <h4 className='font-bold text-5xl'>404</h4>
      <p className='py-3 text-xl font-lg'>Page not found</p>
      <button onClick={()=>navigate('/')}   className='bg-amber-300 py-2 px-5 rounded-lg'>Go to Home Page</button>
      </div>
  )
}
