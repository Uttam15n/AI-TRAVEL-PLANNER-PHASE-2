"use client"
import { Button } from '@/components/ui/button'
import { SignInButton, UserButton, useUser } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { use } from 'react'

function Header() {
  const menuOptions=[
    {
      name:'Home',
      path:'/'
    },
    {
      name:'Pricing',
      path:'/pricing'
    },
    {
      name:'Contact-Us',
      path:'/contact-us'
    }

  ]

  const {user}=useUser();
  const path=usePathname();
  return (
    
    <div className='flex justify-between items-center p-3 '>
      <div className='flex gap-2 items-center'>
             <Image src={'/logo.svg'} alt="logo" width={33} height={33} />
             <h2 className='font-bold text-2xl'>AI Trip Planner</h2>
      </div>
      <div className='flex gap-6 items-center'>
        {menuOptions.map((menu,index)=>(
          <Link  href={menu.path} key={index}>
          <h2 className='text-lg hover:scale-105 transition-all hover:text-primary' >{menu.name}</h2>
          </Link>
        ))}
      </div>
      <div className='flex gap-5 items-center'>
      {!user? <SignInButton mode='modal'><Button>Get Started</Button></SignInButton>:
      path=='/create-new-trip'?<Link href={'/my-trips'}><Button>My Trips</Button></Link>
      :<Link href={'/create-new-trip'}><Button>Create New Trip</Button></Link>}
      <UserButton/>
      </div>
   
    </div>
  )
}

export default Header
