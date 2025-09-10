import React from 'react'
import Chatbot from './_components/Chatbot'
import Iternary from './_components/Iternary'

function CreateNewTrip() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-5 gap-6 p-10'>
      <div className="col-span-2">
        <Chatbot/>

      </div>
      <div className='col-span-3'>
        <Iternary/>
      </div>
      
    </div>
  )
}

export default CreateNewTrip
