"use client";
import { Button } from "@/components/ui/button";
//import { UserDetailsContext } from "@/context/UserDetailsContext";
import { api } from "@/convex/_generated/api";
import { useConvex } from "convex/react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useUserDetails } from "../provider";
import { TripInfo } from "../create-new-trip/_components/Chatbot";
import { ArrowBigRightIcon } from "lucide-react";
import Image from "next/image";
import MyTripCard from "./_components/MyTripCard";

export type Trip={
  tripId:any,
  tripDetails:TripInfo,
  _id:string
}

function MyTrips() {
  const [myTrips, setMyTrips] = useState<Trip[]>([]);

  const {userDetail} = useUserDetails(); 

  const covex = useConvex();

  useEffect(() => {
  if (userDetail?._id) {
    GetUserTrips();
  }
}, [userDetail]);

  const GetUserTrips = async () => {
    const result = await covex.query(api.tripDetails.GetUserTrips, {
      uid: userDetail?._id,
    });
    setMyTrips(result);
    console.log(result);
  };
  return (
    <div className="px-7 p-7 md:px-20 lg:px-40">
      <h2 className="font-bold text-3xl">My Trips</h2>
      {myTrips.length == 0 && (
        <div className="p-7 border rounded-2xl flex flex-col items-center justify-center gap-5 mt-6">
          <h2>You dont have any trips Created. Kindly Create the trip</h2>
          <Link href={"/create-new-trip"}>
            <Button>Create Trip Here</Button>
          </Link>
        </div>
      )}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {myTrips?.map((trip,index)=>(
            <MyTripCard trip={trip} key={index}/>
        ))}
      </div>
    </div>
  );
}

export default MyTrips;
