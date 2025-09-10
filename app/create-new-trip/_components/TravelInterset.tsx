import React from 'react'

export const SelectTravelInterests = [
  {
    id: 1,
    title: 'Adventure',
    desc: 'Thrilling outdoor activities and exploration',
    icon: '🧗‍♂️',
    color: 'bg-red-100 text-red-600'
  },
  {
    id: 2,
    title: 'Sightseeing',
    desc: 'Discover iconic landmarks and scenic views',
    icon: '🏞️',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    id: 3,
    title: 'Cultural',
    desc: 'Immerse in traditions, history and art',
    icon: '🏛️',
    color: 'bg-yellow-100 text-yellow-600'
  },
  {
    id: 4,
    title: 'Food',
    desc: 'Taste delicious local and global cuisines',
    icon: '🍲',
    color: 'bg-green-100 text-green-600'
  },
  {
    id: 5,
    title: 'Nightlife',
    desc: 'Clubs, bars and late night experiences',
    icon: '🌃',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    id: 6,
    title: 'Relaxation',
    desc: 'Calm beaches, spas and peaceful retreats',
    icon: '🛶',
    color: 'bg-pink-100 text-pink-600'
  },
]

function TravelInterestUi({onSelectedOption}: any) {
  return (
    <div>
      <div className='grid grid-cols-3 md:grid-cols-3 gap-2 items-center mt-1'>
        {SelectTravelInterests.map((item, index) => (
          <div
            key={index}
            className='p-3 border rounded-2xl bg-white hover:border-primary cursor-pointer flex flex-col items-center text-center'
            onClick={() => onSelectedOption(`${item.title}: ${item.desc}`)}
          >
            <div className={`text-3xl p-3 rounded-full ${item.color}`}>
              {item.icon}
            </div>
            <h2 className='text-lg font-semibold mt-2'>{item.title}</h2>
            <p className='text-sm text-gray-500'>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TravelInterestUi
