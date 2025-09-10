"use client"
import { Button } from "@/components/ui/button";
import { Clock, ExternalLink, Ticket, Timer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Activity } from "./Chatbot";
import axios from "axios";

type props = {
  activity: Activity;
};

function PlaceCardItem({ activity }: props) {

   const [photoUrl,setPhotoUrl]=useState<string>();

  useEffect(()=>{
    activity&&GetGooglePlaceDetails();
  },[activity])

  const GetGooglePlaceDetails=async()=>{
      const result=await axios.post('/api/google-place-details',{
        placeName:activity?.place_name+":"+activity?.place_address,
      });
      setPhotoUrl(result?.data);
  }
  return (
    <div className="mt-2 flex flex-col gap-2 rounded-2xl shadow-md border border-gray-200 bg-white p-3 hover:shadow-lg transition-shadow">
    <div className="relative w-full h-48 md:h-56 lg:h-64">
    <Image
      src={photoUrl ? photoUrl : "/No-Image.jpg"}
      alt={activity?.place_name}
      fill
      className="rounded-xl shadow-sm object-cover"
    />
  </div>
      <h2 className="font-semibold text-lg mt-3">{activity?.place_name}</h2>
      <p className="text-gray-500 line-clamp-2">{activity?.place_details}</p>
      <h2 className="flex gap-2 text-blue-500 line-clamp-2">
        <Ticket />
        {activity?.ticket_pricing}
      </h2>
      <p className="flex gap-2 text-orange-500">
        <Clock />
        {activity?.time_travel_each_location}
      </p>
      <p className="text-green-500 flex gap-2">
        <Timer />
        {activity?.best_time_to_visit}
      </p>
      <Link
        href={
          "https://www.google.com/maps/search/?api=1&query=" +
          activity?.place_name +
          "  " +
          activity?.place_address
        }
        target="_blank"
      >
        <Button
          size={"sm"}
          variant={"outline"}
          className="w-full mt-3 border-primary"
        >
          view
          <ExternalLink />
        </Button>
      </Link>
    </div>
  );
}

export default PlaceCardItem;
