import React from 'react'

const RidePopUp = (props) => {
    return (
        <div className="bg-white rounded-t-3xl px-5 pt-4 pb-6">

            {/* Drag Handle */}
            <div
                className="flex justify-center mb-4 cursor-pointer"
                onClick={() => {
                    props.setRidePopupPanel(false)
                }}
            >
                <div className="w-14 h-1.5 bg-gray-300 rounded-full"></div>
            </div>

            {/* Header */}
            <h3 className="text-2xl font-bold text-gray-800 text-center">
                New Ride Available
            </h3>
            <p className="text-center text-sm text-gray-500 mt-1">
                You have received a new ride request
            </p>

            {/* Passenger Card */}
            <div className="flex items-center justify-between bg-yellow-400 rounded-2xl p-4 mt-5">
                <div className="flex items-center gap-3">
                    <img
                        className="h-14 w-14 rounded-full object-cover border-2 border-white"
                        src="https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg"
                        alt=""
                    />

                    <div>
                        <h2 className="text-lg font-semibold">
                            {props.ride?.user.fullName}
                        </h2>
                        <p className="text-sm text-gray-700">
                            Passenger
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-xl px-4 py-2 shadow">
                    <p className="text-xs text-gray-500">Fare</p>
                    <h3 className="font-bold text-green-600">
                        ₹{props.ride?.fare}
                    </h3>
                </div>
            </div>

            {/* Ride Details */}
            <div className="mt-6 space-y-4">

                <div className="flex items-start gap-4 bg-gray-100 rounded-xl p-4">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                        <i className="ri-map-pin-user-fill text-green-600 text-lg"></i>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-800">
                            Pickup
                        </h3>
                        <p className="text-sm text-gray-600">
                            {props.ride?.origin}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-4 bg-gray-100 rounded-xl p-4">
                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                        <i className="ri-map-pin-2-fill text-red-600 text-lg"></i>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-800">
                            Destination
                        </h3>
                        <p className="text-sm text-gray-600">
                            {props.ride?.destination}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-4 bg-gray-100 rounded-xl p-4">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                        <i className="ri-currency-line text-green-600 text-lg"></i>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-800">
                            Payment
                        </h3>
                        <p className="text-sm text-gray-600">
                            Cash
                        </p>
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div className="mt-6 space-y-3">

                <button
                    onClick={() => {
                        props.setConfirmRidePopupPanel(true)
                        props.confirmRide()
                    }}
                    className="w-full bg-green-600 text-white font-semibold py-3 rounded-xl"
                >
                    Accept Ride
                </button>

                <button
                    onClick={() => {
                        props.setRidePopupPanel(true)
                    }}
                    className="w-full bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl"
                >
                    Ignore
                </button>

            </div>

        </div>
    )
}

export default RidePopUp