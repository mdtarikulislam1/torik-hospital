import React from 'react'
import CountUp from 'react-countup';

export default function Counter() {
  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 my-3 mx-2 shadow-2xl'>

   <div className='bg-white p-2 lg:p-8 rounded-lg'>
    <img className='w-10 h-10' src="https://i.ibb.co.com/jv0m73KJ/download-3.jpg" alt="doctors" />
    <div className='font-bold text-xl lg:text-2xl py-3'>
    <CountUp
    duration={10}
    enableScrollSpy
    scrollSpyDelay={1000}
    start={50} end={400}>
  {({ countUpRef }) => (
    <div>
      <span ref={countUpRef} />
     +
    </div>
  )}
</CountUp>
<p className='font-semibold'>Total Doctors</p>
    </div>
   </div>
   <div className='bg-white p-2 lg:p-8 rounded-lg shadow-2xl'>
   <img className='w-10 h-10' src="https://i.ibb.co.com/chMygc1b/download-4.jpg" alt="cliant" />
    <div className='font-bold text-xl lg:text-2xl py-3'>
    <CountUp
    duration={10}
    enableScrollSpy
    scrollSpyDelay={1000}
    start={20} end={1000}>
  {({ countUpRef }) => (
    <div>
      <span ref={countUpRef} />
     +
    </div>
  )}
</CountUp>
<p className='font-semibold'>Total Patients</p>
    </div>
   </div>
   <div className='bg-white p-2 lg:p-8 rounded-lg shadow-2xl'>
   <img className='w-10 h-10' src="https://i.ibb.co.com/bgcvP3jc/download-5.jpg" alt="" />
    <div className='font-bold text-xl lg:text-2xl py-3'>
    <CountUp
    duration={10}
    enableScrollSpy
    scrollSpyDelay={1000}
    start={300} end={900}>
  {({ countUpRef }) => (
    <div>
      <span ref={countUpRef} />
     +
    </div>
  )}
</CountUp>
<p className='font-semibold'>Total staffs</p>
    </div>
   </div>
   <div className='bg-white p-2 lg:p-8 rounded-lg shadow-2xl'>
   <img className='w-10 h-10' src="https://i.ibb.co.com/mVRDhsbZ/images.png" alt="" />
    <div className='font-bold text-xl lg:text-2xl py-3'>
    <CountUp
    duration={10}
    enableScrollSpy
    scrollSpyDelay={1000}
    start={200} end={10000}>
  {({ countUpRef }) => (
    <div>
      <span ref={countUpRef} />
     +
    </div>
  )}
</CountUp>
<p className='font-semibold'>Total review</p>
    </div>
   </div>
    </div>
  )
}
