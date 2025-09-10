import React, { useState } from "react";

function TripDurationUi({ onSelectedOption }: any) {
  const [duration, setDuration] = useState(1); // default to 1 week

  const increase = () => setDuration((prev) => prev + 1);
  const decrease = () => setDuration((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div>
      <div className="p-4 border rounded-2xl bg-white text-center flex flex-col items-center">
        <h2 className="text-lg font-semibold mb-2">Trip Duration</h2>
        <p className="text-sm text-gray-500 mb-4">Select your trip length in Days</p>

        <div className="flex items-center gap-4">
          <button
            onClick={decrease}
            className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-full text-lg font-bold hover:bg-gray-300"
          >
            -
          </button>

          <div className="text-2xl font-semibold">{duration} {duration === 1 ? "Days" : "Days"}</div>

          <button
            onClick={increase}
            className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-full text-lg font-bold hover:bg-gray-300"
          >
            +
          </button>
        </div>

        <button
          onClick={() => onSelectedOption(`${duration} ${duration === 1 ? "Day" : "Days"}`)}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/80"
        >
          Confirm
        </button>
      </div>
    </div>
  );
}

export default TripDurationUi;
