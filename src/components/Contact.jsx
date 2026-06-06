import React from 'react'
import { FaUser } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'
const Contact = () => {
  return (
    <div id='contact' className='contact py-20 bg-amber-50'>
     <div className='container mx-auto px-6'>
      <div className='text-center mb-16'>
        <h1 className='text-4xl md:text-5xl text-dark mb-6'>Reach out to us</h1>
         <p className='text-dark max-w-l mx-auto'>lets talk whether its a quick question or a big project were just a message away</p>
      </div>
      {/* contact from */}
      <div className='max-w-2xl mx-auto'>
        <form>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* full name field */}
            <div>
              <label htmlFor='' className='block mb-2 text-dark'>your Name</label>
              <div className='flex items-center gap-4 py-2 pl-4 rounded border border-black'>
                 <FaUser />
                 <input className='w-full outline-none placeholder:text-black placeholder:text-sm' placeholder='Enter your name' type='text'/>
              </div>

            </div>
            {/* email field */}
            <div>
              <label htmlFor='' className='block mb-2 text-dark'>your email</label>
              <div className='flex items-center gap-4 py-2 pl-4 rounded border border-black'>
                 <FaUser />
                 <input className='w-full outline-none placeholder:text-black placeholder:text-sm' placeholder='Enter your email' type='email'/>
              </div>

            </div>

          </div>
          <div>
            <label htmlFor='' className='block mb-2 text-black'>your message</label>
            <textarea className='w-full h-40 px-6 py-6 outline-blue-500 rounded-2xl border border-black'placeholder='Enter you message'>

            </textarea>
          </div>
          <div >
            <button type='submit' className='bg-yellow-500 px-6 py-3 rounded-full text-dark font-semibold cursor-pointer flex items-center gap-2 mt-6'>
              Submit
              <FaArrowRightLong />
            </button>
          </div>
        </form>

      </div>

        <div >

        </div>

     </div>
    </div>
  )
}

export default Contact