import React from 'react'
import assets from '../assets/profile.jpg'

const Hero = () => {
  return (
    <div className='w-full py-40'>
    <div className='container mx-auto px-6'>
        <div className='flex items-center mx-auto gap-4 border-2 border-green-500 rounded-full pl-2 py-2 w-fit text-xs md:text-base md:w-[25%] mb-12'>
            <div className='flex items-center -space-x-5'>
              <div className='w-8 h-8 rounded-full overflow-hidden border-2 border-white'>
                <img className='w-full h-full object-cover object-center' src={assets} alt='' />
              </div>
              <div className='w-8 h-8 rounded-full overflow-hidden border-2 border-white'>
                <img className='w-full h-full object-cover object-center' src={assets} alt='' />
              </div>
              <div className='w-8 h-8 rounded-full overflow-hidden border-2 border-white'>
                <img className='w-full h-full object-cover object-center' src={assets} alt='' />
              </div>
              <div className='w-8 h-8 rounded-full overflow-hidden border-2 border-white'>
                <img className='w-full h-full object-cover object-center' src={assets} alt='' />
              </div>
            </div>
            <span>Trusted by 20k+ people</span>
        </div>
        <h1 className='text-center text-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 max-w-5xl mx-auto leading-tight'>
            <span className='block'>We Help Brands Grow With</span>
            <span className='block'>
              <span className='text-green-500'>Performance</span>{' '}
              <span>Marketing</span>
            </span>
        </h1>
        <p className='max-w-xl mx-auto text-2xl font-thin text-black text-center mb-12 break-words'>At our agency, we take pride in delivering impactful solutions that combine creativity, strategy and technology.</p>
        <div className='mb-6 flex items-center justify-center gap-6'>
            <button className='px-6 py-2.5 bg-green-500 rounded-full text-white font-semibold cursor-pointer'>contact me</button>
            <button className='px-6 py-2.5 bg-yellow-500 rounded-full text-black font-semibold cursor-pointer'>Digital Market</button>
        </div>
        {/* images */}
        <div className='max-w-5xl mx-auto mt-16 rounded-2xl shadow overflow-hidden'>
            <img className='w-full h-full object-cover' src={assets} alt=''/>
        </div>
    </div>
    </div>
  )
}

export default Hero