import { FaArrowRightLong , FaBars, FaXmark } from 'react-icons/fa6'
import React, { useState } from 'react'

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <div className='w-full fixed top-0 z-50 backdrop-blur-2xl'>
        <div className='flex items-center justify-between px-6 py-8 sm:px-12 md:px-24 lg:px-40'>
          
          {/* left section */}
          <div className='flex items-center gap-2'>
            <span className='text-3xl font-bold text-black'>Medh.io</span>
            <div className='w-4 h-4 bg-green-500 rounded-full'></div>
          </div>

          {/* Mid section menu */}
          <div className='hidden md:flex items-center space-x-6 text-black/80 font-semibold'>
            <a href='#home'>Home</a>
            <a href='#services'>Services</a>
            <a href='#work'>Our Work</a>
            <a href='#contact'>Contact Us</a>
          </div>

          {/* right section buttons */}
          <div className='hidden md:block'> 
            <button className='px-6 py-2.5 bg-blue-500 text-black font-semibold rounded-full cursor-pointer flex items-center gap-2'>
              Contact Me
              <FaArrowRightLong/>
            </button>
          </div>

          {/* Mobile version icon */}
          <div className='md:hidden text-xl cursor-pointer z-10 '>
            {
              showMenu ?
                <FaXmark onClick={() => setShowMenu(false)} 
                className='text-xl text-black'/> :
                <FaBars onClick={() => setShowMenu(true)} 
                className='text-xl text-black'/>
            }
          </div>

        </div>
      </div>

      {/* mobile version menu */}
      {
        showMenu && (
          <div className='md:hidden flex flex-col items-center justify-center space-y-6 bg-green-500 w-64 top-0 right-0 h-screen'>
            <a onClick={() => setShowMenu(false)} href='#home'>Home</a>
            <a onClick={() => setShowMenu(false)}  href='#services'>Services</a>
            <a onClick={() => setShowMenu(false)} href='#work'>Our Work</a>
            <a onClick={() => setShowMenu(false)} href='#contact'>Contact Us</a>
          </div>
        )
      }
    </>
  )
}

export default Navbar