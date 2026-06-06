import React from 'react'

const Work = () => {
  const workItems = [
    {
      id: 1,
      title: 'Project 1',
      description: 'A modern landing page design.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      title: 'Project 2',
      description: 'A sleek dashboard for analytics.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      title: 'Project 3',
      description: 'A beautiful mobile app interface.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      title: 'Project 4',
      description: 'An e-commerce product showcase.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 5,
      title: 'Project 5',
      description: 'A creative portfolio highlight.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 6,
      title: 'Project 6',
      description: 'A polished business landing page.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
    }
  ]

  return (
    <div id='work' className='py-20'>
        <div className='container mx-auto px-6 sm:px-12 md:px-24 lg:px-40'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl md:text-5xl text-black mb-6'>Our latest work</h1>
                <p className='text-black max-w-2xl mx-auto text-xl'>whether you're launching a new business or looking to elevate your existing brand</p>

            </div>
            {/* work Section display */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
                {
                    workItems.map((work, index)=>(
                        <div key={index} className='rounded-xl overflow-hidden border border-yellow-500 hover:scale-105 transition duration-300 cursor-pointer'>
                            <img src={work.image} alt={work.title} className='w-full h-64 object-cover' />
                            <div className='mt-6 p-6'>
                                <h3 className='text-2xl font-semibold mb-3'>{work.title}</h3>
                                <p className='text-gray-600'>{work.description}</p>
                            </div>
                        </div>
                    ))
                }

            </div>

        </div>
        
    </div>
  )
}

export default Work