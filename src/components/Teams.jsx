import React from 'react'

const Teams = () => {
  const teams = [
    { id: 1, name: 'Sara Patel', designation: 'Project Manager', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Mila Johnson', designation: 'UI/UX Designer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Noah Smith', designation: 'Lead Developer', image: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Aarav Singh', designation: 'Marketing Expert', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80' },
    { id: 5, name: 'Emma Davis', designation: 'Frontend Developer', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=400&q=80' },
    { id: 6, name: 'Liam Wilson', designation: 'Backend Developer', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
    { id: 7, name: 'Sophia Brown', designation: 'QA Engineer', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80' },
    { id: 8, name: 'James Taylor', designation: 'DevOps Engineer', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80' }
  ]

  return (
    <div id='team' className='py-20 bg-white'>
      <div className='container mx-auto px-6 sm:px-12 md:px-24 lg:px-40'>
        <div className='text-center mb-16'>
          <h1 className='text-4xl md:text-5xl text-black mb-6'>Meet the team</h1>
          <p className='max-w-xl mx-auto text-black text-xl'>behind every successful project is a passionate and skilled team--and ours is no exception</p>
        </div>

        {/* team members display */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {teams.map((team, index) => (
            <div key={index} className='rounded-xl p-6 border border-yellow-500 flex items-center gap-4 hover:scale-105 transition duration-300 cursor-pointer'>
              <div className='w-16 h-16 rounded-full overflow-hidden border-2 border-yellow-500 flex-shrink-0'>
                <img src={team.image} alt={team.name} className='w-full h-full object-cover' />
              </div>
              <div className='flex-1 min-w-0'>
                <h2 className='text-lg font-bold text-black mb-1 break-words'>{team.name}</h2>
                <p className='text-gray-600 text-sm break-words'>{team.designation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Teams