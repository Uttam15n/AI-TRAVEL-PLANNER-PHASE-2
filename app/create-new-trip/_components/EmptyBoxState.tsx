import { Globe2, Landmark, Plane } from 'lucide-react'
import React from 'react'

function EmptyBoxState({onSelectOption}:any) {
  const suggestionList=[
    {
      title:'Create a New Trip',
      icon:<Globe2 className=' text-blue-400 h-2 w-5'/>
    },
    {
      title:'Inspire me Where to go',
      icon:<Plane className=' text-green-500 h-2 w-5'/>
    },
    {
      title:'Discover Hidden Gems',
      icon:<Landmark className=' text-orange-500 h-2 w-5'/>
    },
    {
      title:'Adventure Destination',
      icon:<Globe2 className=' text-yellow-600 h-2 w-5'/>
    },
  ]

  return (
    
    <div className='mt-3'>
      <h2 className='font-bold text-3xl text-center'>Start planning Your new <strong className='text-primary'>Trip with AI</strong></h2>
      <p className='text-center mt-4 text-gray-400'>Discover Tokyo-Shibuya, Cherry Blossoms, Temples <span className='text-primary'>OR</span> Walk through History Colosseum, Vatican, Roman Forum</p>
      <div className='flex flex-col gap-3 mt-4'>
          {suggestionList.map((suggestion,index)=>(
            <div key={index} 
            onClick={()=>onSelectOption(suggestion.title)}
            className='flex items-center gap-1 border rounded-xl p-3 hover:cursor-pointer hover:border-primary hover:text-primary'>
              {suggestion.icon}
              <h2 className='text-lg'>{suggestion.title}</h2>
            </div>
          ))}
        </div>
    </div>
  )
}

export default EmptyBoxState
