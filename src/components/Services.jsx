import React from 'react'

const Services = () => {
  const services = [
    { id: 1, icon: '🎨', title: 'Web Design' , description: 'Web Design'},
    { id: 2, icon: '💻', title: 'Development', description: 'Web Design'},
    { id: 3, icon: '📱', title: 'Mobile App', description: 'Web Design'},
    { id: 4, icon: '🔧', title: 'Support', description: 'Web Design'}
  ]

  return (
    <div id='services' className='py-20'>
        <div className='container mx-auto px-6 sm:px-12 md:px-24 lg:px-40'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl md:text-5xl text-dark mb-6 '>How we can Help you?</h1>
                <p  className='text-black text-xl max-w-2xl mx-auto'>Whether you're launching a new business or looking to elevate your existing brand</p>

            </div>
            {/* services data display*/}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                {
                    services.map((service, index)=>(
                        <div key={index} className='rounded-xl p-12 border border-yellow-500 flex flex-col md:flex-row items-center gap-6 hover:scale-105 transition duration-300 cursor-pointer'>
                            <div className='flex-shrink-0 w-20 aspect-square border-4 border-yellow-500 rounded-full flex items-center justify-center'><span className='w-10 h-10 text-yellow-500 text-2xl'>{service.icon}</span></div>
                            <div className='text-center md:text-start'>
                                <h1 className='text-xl text-black mb-3'>{service.title}</h1>
                                <p className='text-black'>{service.description}</p>
                            </div>
                        </div>
                    ))
                }
            </div>

        </div>
    </div>
  )
}

export default Services