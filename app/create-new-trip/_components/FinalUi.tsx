import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function FinalThankUi({ onViewTrip,disable }: any) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for 2 seconds
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="p-4 border rounded-2xl bg-white text-center flex flex-col items-center">
      <h2 className="text-lg font-semibold mb-2">🎉 Thank you for choosing our app!</h2>
      <p className="text-sm text-gray-500 mb-4">
        Your trip is getting ready...
      </p>

      {loading ? (
        <div className="flex flex-col items-center mt-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-gray-500">Preparing your trip...</p>
        </div>
      ) : (
        <button
          onClick={onViewTrip}
          disabled={disable}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/80"
        >
          View Trip
        </button>
        
      )}
      {/* <Button>Get Travel Options</Button> */}
    </div>
  );
}

export default FinalThankUi;
