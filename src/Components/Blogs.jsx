import React, { useEffect, useState } from 'react'

export default function Blogs() {
  const [jsonans, setJsonAns] = useState([])

  useEffect(() => {
    const ans = async () => {
      const res = await fetch('Blogs.json')
      const data = await res.json()
      setJsonAns(data)
    }
    ans()
  }, [])

  return (
    <div>
      <div className='bg-gray-300 p-3 lg:px-14 lg:py-40'>
        {
          jsonans.map((data) => (
            <div className='bg-white lg:p-16 p-3 my-10 rounded-lg' key={data.id}>
              <h4 className='font-bold text-xl pb-2'>{data.que}</h4>
              <p className='text-gray-700 border-dashed border-y py-6'>Ans: {data.ans}</p>
               <p className='text-gray-600 mt-2'>{data.ans1}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}
