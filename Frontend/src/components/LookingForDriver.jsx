// import React from 'react'

// const LookingForDriver = (props) => {
//     return (
//         <div>
//             <h5 className='p-1 text-center w-[93%] absolute top-0' onClick={() => {
//                 props.setVehicleFound(false)
//             }}><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
//             <h3 className='text-2xl font-semibold mb-5'>Looking for a Driver</h3>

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
//                             <h3 className='text-lg font-medium'>₹{props.fare[ props.vehicleType ]} </h3>
//                             <p className='text-sm -mt-1 text-gray-600'>Cash Cash</p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default LookingForDriver

import React from 'react'

const LookingForDriver = (props) => {
    return (
        // <div className="bg-white rounded-t-3xl px-3 pt-10 pb-10">
        <div className="bg-white rounded-t-3xl h-full flex flex-col justify-center items-center px-5 py-6">

<div className="w-full max-w-md">
    {/* Your existing code goes here */}

      {/* Drag Handle */}
            <div
                className="flex justify-center mb-4 cursor-pointer"
                onClick={() => {
                    props.setVehicleFound(false)
                }}
            >
                <div className="w-14 h-1.5 rounded-full bg-gray-300"></div>
            </div>

            {/* Heading */}
            <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-800">
                    Looking for a Driver
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                    Finding the nearest driver for your ride...
                </p>
            </div>

            {/* Car Image */}
            <div className="flex justify-center mt-6">
                <img
                    className="h-28 object-contain"
                    src="https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg"
                    alt=""
                />
            </div>

            {/* Searching Animation */}
            <div className="flex justify-center mt-5">
                <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full">
                    <span className="w-3 h-3 rounded-full bg-green-500 animate-ping"></span>
                    <span className="text-sm font-medium text-green-700">
                        Searching nearby drivers...
                    </span>
                </div>
            </div>

            {/* Ride Details */}
            <div className="mt-6 space-y-4">

                {/* Pickup */}
                <div className="flex items-start gap-4 bg-gray-100 rounded-2xl p-9">
                    <div className="h-11 w-11 rounded-full bg-green-100 flex items-center justify-center">
                        <i className="ri-map-pin-user-fill text-green-600 text-xl"></i>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-800">
                            Pickup Location
                        </h3>
                        <p className="text-sm text-gray-600">
                            {props.pickup}
                        </p>
                    </div>
                </div>

                {/* Destination */}
                <div className="flex items-start gap-4 bg-gray-100 rounded-2xl p-9">
                    <div className="h-11 w-11 rounded-full bg-red-100 flex items-center justify-center">
                        <i className="ri-map-pin-2-fill text-red-600 text-xl"></i>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-800">
                            Destination
                        </h3>
                        <p className="text-sm text-gray-600">
                            {props.destination}
                        </p>
                    </div>
                </div>

               
            </div>
        </div>
</div>
          
    )
}

export default LookingForDriver