import { PricingTable } from '@clerk/nextjs'
import React from 'react'

function Pricing() {
  return (
    <div className='mt-15'>
      <h2 className='font-bold text-3xl my-5 text-center'>AI Powered Trip Planner - Pick Your Plan</h2>
      <div style={{ maxWidth: '400px', margin: '0 auto', padding: '0 1rem' }}>
      <PricingTable />
    </div>
    <p className='mt-7 text-center'>The above Pricing Table is Installed to Learn only Kindly don't make any Payment as the Application is in development Mode</p>
    </div>
  )
}

export default Pricing
