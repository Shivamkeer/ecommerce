import React from 'react'
import { FaApple, FaFacebook, FaGoogle, FaGoogleDrive, FaInstagram, FaLinkedin, FaMicrosoft } from 'react-icons/fa'
const Company = () => {
  return (
    <div className='py-20 bg-amber-50'>
        <div className='container mx-auto px-6'>
            <p className='text-xl md:text-2xl text-center mb-16'>Trusted by leading companies</p>
            {/* display company icons */}
            <div className='flex flex-wrap items-centre justify-center gap-12'>
                <div className='w-20 h-20 rounded-full border border-yellow-500 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaMicrosoft className='w-20 h-10 text-yellow-500'/>
                </div>
                <div className='w-20 h-20 rounded-full border border-yellow-500 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaFacebook className='w-20 h-10 text-yellow-500'/>
                </div>
                <div className='w-20 h-20 rounded-full border border-yellow-500 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaLinkedin className='w-20 h-10 text-yellow-500'/>
                </div>
                <div className='w-20 h-20 rounded-full border border-yellow-500 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaApple className='w-20 h-10 text-yellow-500'/>
                </div>
                <div className='w-20 h-20 rounded-full border border-yellow-500 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaInstagram className='w-20 h-10 text-yellow-500'/>
                </div>
                <div className='w-20 h-20 rounded-full border border-yellow-500 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaGoogle className='w-20 h-10 text-yellow-500'/>
                </div>
                <div className='w-20 h-20 rounded-full border border-yellow-500 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaGoogleDrive className='w-20 h-10 text-yellow-500'/>
                </div>
            </div>
        </div>
        </div>
  )
}

export default Company