"use client"
import React, { useContext, useEffect, useState } from 'react'
import Header from './_components/Header';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { UserDetailsContext } from '@/context/UserDetailsContext';
import { TripContextType, TripDetailContext } from '@/context/TripDetailsContext';
import { TripInfo } from './create-new-trip/_components/Chatbot';

function Provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  const[userDetail,setUserDetail]=useState<any>(null);

  const[tripDetail,setTripDetail]=useState<TripInfo | null>(null);

  const CreateUser=useMutation(api.user.CreateNewUser)

  const {user}=useUser();

  useEffect(()=>{
      user&&CreateNewUser();
  },[user])

  const CreateNewUser=async()=>{
    if(user){
    const result=await CreateUser({
        email:user?.primaryEmailAddress?.emailAddress??'',
        imageUrl:user?.imageUrl??'',
        name:user?.fullName??''
    })
    setUserDetail(result);
  }
  }

  return (
    <UserDetailsContext.Provider value={{userDetail,setUserDetail}}>
      <TripDetailContext.Provider value={{tripDetail,setTripDetail}}>
    <div>
      <Header />
      {children}
    </div>
    </TripDetailContext.Provider>
    </UserDetailsContext.Provider>
  )
}

export default Provider


export const useUserDetails=()=>{
  return  useContext(UserDetailsContext)
}

export const useTripDetails=():TripContextType|undefined=>{
  return useContext(TripDetailContext);
}