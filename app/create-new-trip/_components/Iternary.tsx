"use client"
import React, { useEffect, useState } from "react";
import { Timeline } from "@/components/ui/timeline";
import Image from "next/image";
import { ArrowLeft, Clock, ExternalLink, Star, Ticket, Timer, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import HotelCardItem from "./HotelCardItem";
import PlaceCardItem from "./PlaceCardItem";
import { useTripDetails } from "@/app/provider";
import { Activity, TripInfo } from "./Chatbot";

function Iternary() {
  //@ts-ignore
    const{tripDetail,setTripDetail}=useTripDetails();
    const[tripDatas,setTripData]=useState<TripInfo|null>(null);

    useEffect(()=>{
      tripDetail&&setTripData(tripDetail);
    },[tripDetail])
  
  // const TRIP_DATA = {
  //   destination: "Delhi",
  //   duration: "2 days",
  //   origin: "Bengaluru",
  //   budget: "Cheap: Stay conscious of costs",
  //   group_size: "1",
  //   hotels: [
  //     {
  //       hotel_name: "Hotel Amax Inn",
  //       hotel_address: "26, Arakashan Road, Ram Nagar, New Delhi 110055",
  //       price_per_night: "₹1,200",
  //       hotel_image_url: "https://example.com/amaxinn.jpg",
  //       geo_coordinates: {
  //         latitude: 28.6485,
  //         longitude: 77.2207,
  //       },
  //       rating: 3.8,
  //       description:
  //         "Simple and clean budget accommodation near New Delhi Railway Station with free breakfast.",
  //     },
  //     {
  //       hotel_name: "Hotel Hari Piorko",
  //       hotel_address: "Main Bazar, Paharganj, New Delhi 110055",
  //       price_per_night: "₹1,500",
  //       hotel_image_url: "https://example.com/haripiorko.jpg",
  //       geo_coordinates: {
  //         latitude: 28.6448,
  //         longitude: 77.2082,
  //       },
  //       rating: 4,
  //       description:
  //         "Popular backpacker spot in vibrant Paharganj, offering basic amenities and close proximity to metro.",
  //     },
  //     {
  //       hotel_name: "Bloomrooms @ New Delhi Railway Station",
  //       hotel_address: "8593, Arakashan Road, Paharganj, New Delhi 110055",
  //       price_per_night: "₹1,800",
  //       hotel_image_url: "https://example.com/bloomrooms.jpg",
  //       geo_coordinates: {
  //         latitude: 28.6423,
  //         longitude: 77.2124,
  //       },
  //       rating: 4.2,
  //       description:
  //         "Smart budget property with modern minimalist design, AC rooms and walking distance to transportation hubs.",
  //     },
  //   ],
  //   itinerary: [
  //     {
  //       day: 1,
  //       day_plan:
  //         "Adventure activities focusing on nature and adrenaline in Delhi",
  //       best_time_to_visit_day:
  //         "Early morning start to avoid crowds, especially during October-March",
  //       activities: [
  //         {
  //           place_name: "Asola Bhatti Wildlife Sanctuary",
  //           place_details:
  //             "Largest surviving natural area in Delhi with hiking trails, bird watching and adventure activities like rock climbing and zip-lining.",
  //           place_image_url: "https://example.com/asola.jpg",
  //           geo_coordinates: {
  //             latitude: 28.4712,
  //             longitude: 77.2198,
  //           },
  //           place_address: "Near Surajkund, Tughlakabad, New Delhi 110044",
  //           ticket_pricing:
  //             "₹100 entry + ₹800 for adventure activities package",
  //           time_travel_each_location:
  //             "2 hours by metro + auto from Central Delhi",
  //           best_time_to_visit: "7:00-11:00 AM (Mon-Sat)",
  //         },
  //         {
  //           place_name: "Delhi Flying Club",
  //           place_details:
  //             "Experience aerial adventure with microlight flights offering bird's eye view of Delhi skyline.",
  //           place_image_url: "https://example.com/flyingclub.jpg",
  //           geo_coordinates: {
  //             latitude: 28.5931,
  //             longitude: 77.232,
  //           },
  //           place_address: "Safdarjung Airport, New Delhi 110003",
  //           ticket_pricing: "Starting ₹2,500 for 15-min flight",
  //           time_travel_each_location: "90 mins from Asola Sanctuary",
  //           best_time_to_visit: "Sunrise flight at 5:30-7:30 AM",
  //         },
  //       ],
  //     },
  //     {
  //       day: 2,
  //       day_plan: "Cultural adrenaline via heritage cycles and exploration",
  //       best_time_to_visit_day:
  //         "Cool morning hours (7-11 AM) for cycling, afternoon indoor adventure activity",
  //       activities: [
  //         {
  //           place_name: "Old Delhi Heritage Cycling Tour",
  //           place_details:
  //             "Guided early morning cycling tour through Chandni Chowk alleys showing Mughal-era architecture with food stops.",
  //           place_image_url: "https://example.com/delhicycling.jpg",
  //           geo_coordinates: {
  //             latitude: 28.6517,
  //             longitude: 77.2202,
  //           },
  //           place_address: "Meeting point: Fountain Chowk, Chandni Chowk",
  //           ticket_pricing: "₹600 including bike rental",
  //           time_travel_each_location: "Metro to Chandni Chowk Station",
  //           best_time_to_visit: "7:00-10:00 AM",
  //         },
  //         {
  //           place_name: "Escape Room Experiences",
  //           place_details:
  //             "Adventure puzzle challenges at Mystery Rooms Delhi (CP) or Breakout Games (Saket) with themes ranging from haunted houses to bank heists.",
  //           place_image_url: "https://example.com/escaperoom.jpg",
  //           geo_coordinates: {
  //             latitude: 28.6324,
  //             longitude: 77.2197,
  //           },
  //           place_address: "F-16 Connaught Place, New Delhi 110001",
  //           ticket_pricing: "₹800 per person",
  //           time_travel_each_location: "30 mins by metro from Old Delhi",
  //           best_time_to_visit: "Afternoons (2:00-6:00 PM)",
  //         },
  //       ],
  //     },
  //   ],
  // };
  const data = tripDatas ? [
    {
      title: "Recommended Hotels",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tripDatas?.hotels.map((hotel, index) => (
            <HotelCardItem key={index} hotel={hotel} />
          ))}
        </div>
      ),
    },
    ...tripDatas?.itinerary.map((dayData: { day: any; best_time_to_visit_day: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; activities: Activity[]; }) => ({
      title: `Day ${dayData?.day}`,
      content: (
        <div>
          <h1 className="font-semibold text-lg">
            Best Time :{dayData?.best_time_to_visit_day}
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            {dayData?.activities.map((activity: Activity, index: React.Key | null | undefined) => (
              <PlaceCardItem key={index} activity={activity} />
            ))}
          </div>
        </div>
      ),
    })),
  ]:[];
  return (
    <div className="relative w-full h-[83vh] overflow-auto rounded-3xl">
  {tripDatas ? (
    <Timeline data={data} tripData={tripDatas} />
  ) : (
    <div className="relative w-full h-full">
      {/* Background Image */}
      <Image 
        src="/Travel-solgan.png" 
        alt="travel" 
        fill
        className="object-cover rounded-3xl"
        priority
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent rounded-3xl" />

      {/* Text */}
      <h2 className="flex gap-2 items-center text-3xl font-semibold text-white absolute bottom-10 left-20 md:left-20 drop-shadow-lg">
        <ArrowLeft /> Getting to know to build the perfect trip here...
      </h2>
    </div>
  )}
</div>

  );
}

export default Iternary;
