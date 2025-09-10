"use client"
import { ArrowBigRightIcon } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Trip } from "../page";
import axios from "axios";
import Link from "next/link";

type Props={
  trip:Trip
}

function MyTripCard({trip}:Props) {
  const [photoUrl,setPhotoUrl]=useState<string>();

  useEffect(()=>{
    trip&&GetGooglePlaceDetails();
  },[trip])

  const GetGooglePlaceDetails=async()=>{
      const result=await axios.post('/api/google-place-details',{
        placeName:trip?.tripDetails?.destination,
      });
      setPhotoUrl(result?.data);
  }
  return (
    <Link href={'/view-trips/'+ trip?.tripId} className="p-5 shadow rounded-2xl">
      <div className="relative w-full h-48 md:h-56 lg:h-64">
          <Image
            src={photoUrl ? photoUrl : "/No-Image.jpg"}
            alt={trip?.tripId}
            fill
            className="rounded-md shadow-sm object-cover"
          />
        </div>
      <h2 className="flex gap-2 font-semibold text-xl mt-3">
        {trip?.tripDetails?.origin} <ArrowBigRightIcon />{" "}
        {trip?.tripDetails?.destination}
      </h2>
      <h2 className="mt-2 text-gray-500">{trip?.tripDetails?.duration} Trip With {trip?.tripDetails?.budget} Budget</h2>
    </Link>
  );
}

export default MyTripCard;
