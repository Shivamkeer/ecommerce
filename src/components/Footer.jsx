import React from 'react'
import { FaFacebook, FaGoogle, FaInstagram, FaTwitter ,FaLinkedin } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='py-20'>
        <div className='container mx-auto px-6 sm:px-12 md:px-24 lg:px-40'>
           <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
            {/* left section*/}
            <div>
                <div className='mb-4'>
                    <span className='text-black text-2xl font-semibold'>medh.io</span>
                    <div className='w-4 h-4 bg-yellow-500 rounded-full'>
                 </div> 
                </div>
                <p className='mb-4 text-black'>whether youre launching a new business or looking to elevate your existing brand.</p>
                <div className='flex items-center gap-6 py-2 font-semibold text-black'>
                    <a href='#home'>Home</a>
                     <a href='#services'>Services</a>
                     <a href='#work'>Our Work</a>
                     <a href='#contact'>Contact Us</a>
                </div>
            </div>
            {/* right section*/}
            <div>
          <h3 className='text-black text-xl font-semibold mb-3'> Subscribe to our newsletters</h3>
             <p className='text-sm text-black'>the latest news, articles, and resources, sent to your inbox weekly.</p>
             <div className='mt-4 flex flex-col md:flex-row items-start gap-2'>
                <input className='w-full px-6 py-3 border border-black rounded outline-none placeholder:text-sm' placeholder='Entre your email' type="email" />
                <button className='px-6 py-3 bg-yellow-500 rounded text-black font-semibold cursor-pointer'>Subscribe</button>
             </div>
            </div>
           </div>

           <div className='mt-6 border-t border-t-black py-4 flex flex-col md:flex-row items-start gap-6 justify-between'>
            <p className='text-black'>Copyright 2025 @ TheshivamCodes -All Right Reserved.</p>
            <div className='flex items-center gap-4 text-xl text-yellow-500'>
                <FaFacebook className='cursor-pointer' />
                <FaTwitter className='cursor-pointer'/>
                <FaInstagram className='cursor-pointer' />
                <FaLinkedin className='cursor-pointer' />
                <FaGoogle className='cursor-pointer' />
            </div>
           </div>
        </div>
     </div>
  )
}

export default Footer