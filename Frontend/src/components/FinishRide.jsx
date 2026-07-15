import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const FinishRide = (props) => {
  const navigate = useNavigate();

  async function endRide() {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/ride/end-ride?rideId=${props.ride._id}`,
        {}, // empty body since rideId is in query
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("captainToken")}`,
          },
        },
      );

      if (response.status === 200) {
        navigate("/captainhome");
      }
    } catch (error) {
      console.error("Error ending ride:", error);
      alert("Failed to finish the ride. Please try again.");
    }
  }

  return (
  <div className="relative w-full max-w-md mx-auto bg-white rounded-3xl p-6 shadow-xl">

    {/* Drag Handle */}
    <div
      className="flex justify-center mb-4 cursor-pointer"
      onClick={() => props.setFinishRidePanel(false)}
    >
      <div className="w-14 h-1.5 bg-gray-300 rounded-full"></div>
    </div>

    {/* Heading */}
    <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
      Finish Ride
    </h2>

    {/* Passenger Card */}
    <div className="flex items-center justify-between bg-yellow-50 border border-yellow-300 rounded-2xl p-4 shadow-sm">

      <div className="flex items-center gap-3">
        <img
          className="h-14 w-14 rounded-full object-cover border-2 border-white shadow"
          src="https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg"
          alt="User"
        />

        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {props.ride?.user?.fullName}
          </h3>
          <p className="text-sm text-gray-500">Passenger</p>
        </div>
      </div>

      <div className="bg-white px-4 py-2 rounded-xl shadow-sm">
        <p className="text-lg font-bold text-gray-800">2.2 KM</p>
      </div>
    </div>

    {/* Ride Details */}
    <div className="mt-6 space-y-4">

      {/* Pickup */}
      <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-4 shadow-sm">
        {/* <div className="h-10 w-10 flex items-center justify-center rounded-full bg-green-100">
          <i className="ri-map-pin-user-fill text-green-600 text-lg"></i>
        </div> */}

        <div>
          <p className="text-gray-800 font-medium">
            {props.ride?.pickup}
          </p>
        </div>
      </div>

      {/* Destination */}
      <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-4 shadow-sm">
        <div className="h-10 w-10 flex items-center justify-center rounded-full bg-red-100">
          <i className="ri-map-pin-2-fill text-red-600 text-lg"></i>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Destination
          </p>

          <p className="text-gray-800 font-medium">
            {props.ride?.destination}
          </p>
        </div>
      </div>

      {/* Fare */}
      <div className="flex items-center justify-between bg-green-50 rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
            <i className="ri-currency-line text-green-600"></i>
          </div>

          <div>
            <p className="text-sm text-gray-500">Payment</p>
            <p className="font-semibold">Cash</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-green-600">
          ₹{props.ride?.fare}
        </h3>
      </div>
    </div>

    {/* Finish Button */}
    <button
      onClick={endRide}
      className="w-full mt-8 bg-green-600 hover:bg-green-700 transition duration-300 text-white text-lg font-semibold py-4 rounded-2xl shadow-lg"
    >
      Finish Ride
    </button>
  </div>
);
};

export default FinishRide;
