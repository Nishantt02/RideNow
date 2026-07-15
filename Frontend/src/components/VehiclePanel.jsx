import React from "react";

const VehiclePanel = (props) => {
  return (
    <div className="relative h-full overflow-y-auto px-2 pt-2 pb-10">
      {/* Drag Handle */}
      <div
        className="flex justify-center mb-2 cursor-pointer"
        onClick={() => props.setVehiclePanel(false)}
      >
        <div className="w-14 h-1.5 rounded-full bg-gray-300"></div>
      </div>

      {/* Heading */}
      <h3 className="text-2xl font-semibold mb-4">Choose a Vehicle</h3>

      {/* Car */}
      <div
        onClick={() => {
          props.setConfirmRidePanel(true);
          props.selectVehicle("car");
        }}
        className="flex items-center justify-between border-2 active:border-black mb-3 rounded-xl w-full p-3 cursor-pointer"
      >
        <img
          className="h-12 w-16 object-cover rounded"
          src="https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg"
          alt="Car"
        />

        <div className="flex-1 ml-3">
          <h4 className="font-medium text-base">
            RideNowGo <span><i className="ri-user-3-fill"></i> 4</span>
          </h4>
          <h5 className="font-medium text-sm">2 mins away</h5>
          <p className="text-xs text-gray-600">
            Affordable, compact rides
          </p>
        </div>

        <h2 className="text-lg font-semibold">₹{props.fare.car}</h2>
      </div>

      {/* Moto */}
      <div
        onClick={() => {
          props.setConfirmRidePanel(true);
          props.selectVehicle("moto");
        }}
        className="flex items-center justify-between border-2 active:border-black mb-3 rounded-xl w-full p-3 cursor-pointer"
      >
        <img
          className="h-12 w-16 object-cover rounded"
          src="https://upload.wikimedia.org/wikipedia/commons/2/22/Motorbike.jpg"
          alt="Moto"
        />

        <div className="flex-1 ml-3">
          <h4 className="font-medium text-base">
            Moto <span><i className="ri-user-3-fill"></i> 1</span>
          </h4>
          <h5 className="font-medium text-sm">3 mins away</h5>
          <p className="text-xs text-gray-600">
            Affordable motorcycle rides
          </p>
        </div>

        <h2 className="text-lg font-semibold">₹{props.fare.moto}</h2>
      </div>

      {/* Auto */}
      <div
        onClick={() => {
          props.setConfirmRidePanel(true);
          props.selectVehicle("auto");
        }}
        className="flex items-center justify-between border-2 active:border-black mb-2 rounded-xl w-full p-3 cursor-pointer"
      >
        <img
          className="h-12 w-16 object-cover rounded"
          src="https://upload.wikimedia.org/wikipedia/commons/5/52/Auto.jpeg"
          alt="Auto"
        />

        <div className="flex-1 ml-3">
          <h4 className="font-medium text-base">
            RideNowAuto <span><i className="ri-user-3-fill"></i> 3</span>
          </h4>
          <h5 className="font-medium text-sm">3 mins away</h5>
          <p className="text-xs text-gray-600">
            Affordable Auto rides
          </p>
        </div>

        <h2 className="text-lg font-semibold">₹{props.fare.auto}</h2>
      </div>
    </div>
  );
};

export default VehiclePanel;