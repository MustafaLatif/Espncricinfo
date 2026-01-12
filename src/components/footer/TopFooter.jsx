import React from 'react'

const TopFooter = () => {
  return (
    <div className='md:bg-black  sm:bg-white flex items-center flex-col lg:h-60'>
      <span className='md:text-white sm:text-black font-bold  text-4xl '>,,</span>
      <h4 className='md:text-white sm:text-black'>First and foremost, I need one</h4>
      <p className='md:text-white sm:text-black'> 
Kerry O'Keefe says Chris Martin has nothing on Josh Hazelwood</p>
    <ul className='flex space-x-4 mb-4'>
      <li className='md:text-gray-400 sm:text-black text-sm cursor-pointer'>Share</li>
      <span className='md:text-white sm:text-black'>.</span>
      <li className=' md:text-gray-400 sm:text-black text-sm cursor-pointer'>See All</li>
      </ul>
    </div>
  )
}

export default TopFooter