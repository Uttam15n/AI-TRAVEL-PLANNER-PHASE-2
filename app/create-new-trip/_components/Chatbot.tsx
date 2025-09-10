"use client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import { Loader, Send } from "lucide-react";
import React, { useEffect, useState } from "react";
import EmptyBoxState from "./EmptyBoxState";
import GroupSizeUi from "./GroupSizeUi";
import BudgetUi from "./BudgetUi";
import TripDurationUi from "./TripDuration";
import FinalThankUi from "./FinalUi";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useTripDetails, useUserDetails } from "@/app/provider";
import { v4 as uuidv4 } from "uuid";
import TravelInterestUi from "./TravelInterset";

type Message = {
  role: string;
  content: string;
  ui?: string | null;
};

export type TripInfo = {
  budget: string;
  destination: string;
  duration: string;
  group_size: string;
  hotels: Hotel[];
  itinerary: ItineraryDay;
  origin: string;
};

export type Hotel = {
  hotel_name: string;
  hotel_address: string;
  price_per_night: string;
  hotel_image_url: string;
  geo_coordinates: {
    latitude: number;
    longitude: number;
  };
  rating: number;
  description: string;
};

export type Activity = {
  place_name: string;
  place_details: string;
  place_image_url: string;
  geo_coordinates: {
    latitude: number;
    longitude: number;
  };
  place_address: string;
  ticket_pricing: string;
  time_travel_each_location: string;
  best_time_to_visit: string;
};

type ItineraryDay = {
  [x: string]: any;
  day: number;
  day_plan: string;
  best_time_to_visit_day: string;
  activities: Activity[];
};

function Chatbot() {
  const [messages, setMessage] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState<string>();
  const [Loading, setLoading] = useState(false);
  const [isFinal, setIsFinal] = useState(false);
  const [tripDetails, setTripDetails] = useState<TripInfo>();
  const SaveTripDeatils = useMutation(api.tripDetails.CreateTripDetails);
  const { userDetail} = useUserDetails();
  //@ts-ignore
  const{tripDetail,setTripDetail}=useTripDetails();

  const onSend = async () => {
    if (!userInput?.trim()) return "";
    setLoading(true);
    setUserInput("");
    const newMsg: Message = {
      role: "user",
      content: userInput,
    };

    setMessage((prev: Message[]) => [...prev, newMsg]);
    const result = await axios.post("/api/aimodel", {
      messages: [...messages, newMsg],
      isFinal: isFinal,
    });
    console.log("TRIP", result.data);

    !isFinal &&
      setMessage((prev: Message[]) => [
        ...prev,
        {
          role: "assistant",
          content: result?.data?.resp,
          ui: result?.data?.ui ?? undefined,
        },
      ]);
    if (isFinal) {
      setTripDetails(result?.data?.trip_plan);
      setTripDetail(result?.data?.trip_plan);
      const tripid = uuidv4();
      console.log(tripid);
      console.log(userDetail?._id)
      console.log(result)
      await SaveTripDeatils({
        tripDetails: result?.data?.trip_plan,
        tripId: tripid,
        uid: userDetail?._id,
      });
    }
    setLoading(false);
  };

  const renderGenerativeUi = (ui: string) => {
    if (ui == "budget") {
      //console.log(userDetail?._id.type())
      return (
        <BudgetUi
          onSelectedOption={(v: string) => {
            setUserInput(v);
            onSend();
          }}
        />
        
      );
      
    } else if (ui == "groupSize") {
      return (
        <GroupSizeUi
          onSelectedOption={(v: string) => {
            setUserInput(v);
            onSend();
          }}
        />
      );
    } else if (ui == "tripDuration") {
      return (
        <TripDurationUi
          onSelectedOption={(v: string) => {
            setUserInput(v);
            onSend();
          }}
        />
      );
    } 
    else if (ui == "travelInterest" || ui=='TravelInterest') {
      return (
        <TravelInterestUi
          onSelectedOption={(v: string) => {
            setUserInput(v);
            onSend();
          }}
        />
      );
    } 
    
    else if (ui == "final" || ui == "Final") {
      return <FinalThankUi disable={!tripDetails} />;
    }
    return null;
  };

  useEffect(() => {
    const lasMsg = messages[messages.length - 1];
    if (lasMsg?.ui == "final" || lasMsg?.ui == "Final") {
      setIsFinal(true);
      setUserInput("Ok Great");
      onSend();
    }
  }, [messages]);

  useEffect(() => {
    if (isFinal && userInput) {
      onSend();
    }
  }, [isFinal]);

  return (
    <div className="h-[85vh] flex flex-col border border-gray-300 shadow rounded-2xl p-5">
  {messages?.length == 0 && (
    <EmptyBoxState
      onSelectOption={(v: string) => {
        setUserInput(v);
        onSend();
      }}
    />
  )}

  {/* Chat messages */}
  <section className="flex-1 overflow-y-auto p-4">
    {messages.map((msg: Message, index) =>
      msg.role == "user" ? (
        <div className="flex justify-end mt-2" key={index}>
          <div className="max-w-lg bg-primary text-white px-4 py-2 rounded-xl">
            {msg.content}
          </div>
        </div>
      ) : (
        <div className="flex justify-start mt-2" key={index}>
          <div className="max-w-lg bg-gray-200 text-black px-4 py-2 rounded-xl">
            {msg.content}
        {/* ✅ Only render UI if `ui` is present */}
        {msg.ui && renderGenerativeUi(msg.ui)}
          </div>
        </div>
      )
    )}
    {Loading && (
      <div className="flex justify-start mt-2">
        <div className="max-w-lg bg-gray-200 text-black px-4 py-2 rounded-xl">
          <Loader className="animate-spin" />
        </div>
      </div>
    )}
  </section>

  {/* Input box */}
  <div className="border border-gray-300 rounded-2xl shadow-md relative bg-white">
    <Textarea
      placeholder="Create a trip from Bengaluru to Paris"
      className="w-full h-28 border-none bg-transparent resize-none p-4 focus:outline-none focus:ring-0"
      onChange={(event) => setUserInput(event.target.value)}
      value={userInput}
    />
    <Button
      size={"icon"}
      className="absolute bottom-4 right-4 rounded-full shadow-md"
      onClick={() => onSend()}
    >
      <Send className="h-4 w-4" />
    </Button>
  </div>
</div>
  );
}

export default Chatbot;
