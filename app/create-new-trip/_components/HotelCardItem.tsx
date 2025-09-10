"use client"
import { Button } from "@/components/ui/button";
import { Star, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Hotel } from "./Chatbot";
import axios from "axios";

type props = {
  hotel: Hotel;
};

function HotelCardItem({ hotel }: props) {


  const [photoUrl,setPhotoUrl]=useState<string>();

  useEffect(()=>{
    hotel&&GetGooglePlaceDetails();
  },[hotel])

  const GetGooglePlaceDetails=async()=>{
      const result=await axios.post('/api/google-place-details',{
        placeName:hotel?.hotel_name,
      });
      setPhotoUrl(result?.data);
  }

  return (
    <div className="flex flex-col gap-1 rounded-2xl shadow-md border border-gray-200 bg-white p-3 hover:shadow-lg transition-shadow">
      <div className="relative w-full h-48 md:h-56 lg:h-64">
          <Image
            src={photoUrl ? photoUrl : "/No-Image.jpg"}
            alt={hotel?.hotel_name}
            fill
            className="rounded-xl shadow-sm object-cover"
          />
        </div>
      <h2 className="font-semibold text-lg">{hotel?.hotel_name}</h2>
      <h2 className="text-gray-500 ">{hotel?.hotel_address}</h2>
      <div className="flex justify-between items-center">
        <p className="flex gap-2 text-green-600">
          <Wallet />
          {hotel?.price_per_night} Per Night.
        </p>
        <p className="text-yellow-500 flex gap-2">
          <Star />
          {hotel?.rating}
        </p>
      </div>
      <h2 className="line-clamp-2 text-gray-500">{hotel?.description}</h2>
      <Link
        href={
          "https://www.google.com/maps/search/?api=1&query=" +
          hotel?.hotel_name +
          "  " +
          hotel?.hotel_address
        }
        target="_blank"
      >
        <Button variant={"outline"} className="mt-1 border-primary w-full">
          View
        </Button>
      </Link>
    </div>
  );
}

export default HotelCardItem;
