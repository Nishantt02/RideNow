// import React from 'react'

// const ConfirmRide = (props) => {
//     return (
//         <div>
//             <h5 className='p-1 text-center w-[93%] absolute top-0' onClick={() => {
//                 props.setConfirmRidePanel(false)
//             }}><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
//             <h3 className='text-2xl font-semibold mb-5'>Confirm your Ride</h3>

//             <div className='flex gap-2 justify-between flex-col items-center'>
//                 <img className='h-20' src="https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg" alt="" />
//                 <div className='w-full mt-5'>
//                     <div className='flex items-center gap-5 p-3 border-b-2'>
//                         <i className="ri-map-pin-user-fill"></i>
//                         <div>
//                             <h3 className='text-lg font-medium'>562/11-A</h3>
//                             <p className='text-sm -mt-1 text-gray-600'>{props.pickup}</p>
//                         </div>
//                     </div>
//                     <div className='flex items-center gap-5 p-3 border-b-2'>
//                         <i className="text-lg ri-map-pin-2-fill"></i>
//                         <div>
//                             <h3 className='text-lg font-medium'>562/11-A</h3>
//                             <p className='text-sm -mt-1 text-gray-600'>{props.destination}</p>
//                         </div>
//                     </div>
//                     <div className='flex items-center gap-5 p-3'>
//                         <i className="ri-currency-line"></i>
//                         <div>
//                             <h3 className='text-lg font-medium'>₹{props.fare[ props.vehicleType ]}</h3>
//                             <p className='text-sm -mt-1 text-gray-600'>Cash Cash</p>
//                         </div>
//                     </div>
//                 </div>
//                 <button onClick={() => {
//                     props.setVehicleFound(true)
//                     props.setConfirmRidePanel(false)
//                     props.createRide()
                    
//                 }} className='w-full mt-5 bg-green-600 text-white font-semibold p-2 rounded-lg'>Confirm</button>
//             </div>
//         </div>
//     )
// }

// export default ConfirmRide
import React from "react";

const ConfirmRide = (props) => {
  const confirmRide = async () => {
    const result = await props.createRide();
    if (!result) return;

    props.setVehicleFound(true);
    props.setConfirmRidePanel(false);
  };

  return (
    <div className="flex-1 w-full flex flex-col justify-center items-center overflow-y-auto px-5">
      {/* Drag Handle */}
      <div
        onClick={() => props.setConfirmRidePanel(false)}
        className="flex justify-center pt-3 cursor-pointer w-full"
      >
        <div className="w-14 h-1.5 rounded-full bg-gray-300"></div>
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-bold text-center mt-4">
        Confirm Your Ride
      </h2>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto w-full pb-5">
        {/* Vehicle Image */}
        <div className="flex justify-center my-5">
          <img
            className="h-24 object-contain"
            src="https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg"
            alt="Vehicle"
          />
        </div>

        {/* Ride Details */}
        <div className="bg-gray-50 rounded-2xl shadow-sm overflow-hidden">
          {/* Pickup */}
          <div className="flex items-start gap-4 p-4 border-b">
            <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center">
              <i className="ri-map-pin-user-fill text-green-600 text-lg"></i>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">Pickup</h3>
              <p className="text-sm text-gray-500 break-words">
                {props.pickup}
              </p>
            </div>
          </div>

          {/* Destination */}
          <div className="flex items-start gap-4 p-4 border-b">
            <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center">
              <i className="ri-map-pin-2-fill text-red-600 text-lg"></i>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">Destination</h3>
              <p className="text-sm text-gray-500 break-words">
                {props.destination}
              </p>
            </div>
          </div>

          {/* Fare */}
          <div className="flex items-center gap-4 p-4">
            <div className="w-11 h-11 rounded-full bg-yellow-100 flex items-center justify-center">
              <i className="ri-money-rupee-circle-fill text-yellow-600 text-xl"></i>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">
                ₹{props.fare?.[props.vehicleType]}
              </h3>
              <p className="text-sm text-gray-500">Cash Payment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="w-full pb-4 pt-2">
        <button
          onClick={confirmRide}
          className="w-full py-4 bg-green-600 hover:bg-green-700 active:scale-95 transition-all duration-200 rounded-xl text-white font-semibold text-lg shadow-lg"
        >
          Confirm Ride
        </button>
      </div>
    </div>
  );
};

export default ConfirmRide;
