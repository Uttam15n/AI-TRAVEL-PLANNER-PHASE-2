"use client"
import Iternary from '@/app/create-new-trip/_components/Iternary';
import { Trip } from '@/app/my-trips/page';
import { useTripDetails, useUserDetails } from '@/app/provider';
import { api } from '@/convex/_generated/api';
import { useConvex } from 'convex/react';
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function ViewTrip() {

  const {tripid} = useParams();

  const {userDetail,setUserDetail} =useUserDetails();
  //@ts-ignore
  const{tripDetail,setTripDetail}=useTripDetails();
  
  const [tripData,setTripData]=useState<Trip>();

  const convex=useConvex();

  useEffect(()=>{
    userDetail&&GetTrip();
  },[userDetail])

  const GetTrip=async()=>{
    const result=await convex.query(api.tripDetails.GetTripById,{
      uid:userDetail?._id,
      tripid:tripid+''
    })
     console.log(result);
     setTripData(result);
     setTripDetail(result?.tripDetails);
  }

  return (
    <div>
      <Iternary />
    </div>
  )
}

export default ViewTrip
