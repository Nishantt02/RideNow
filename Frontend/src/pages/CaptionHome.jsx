import React, { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CaptainDetails from '../components/CaptainDetails.jsx'
import RidePopUp from '../components/RidePopUp.jsx'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
 import ConfirmRidePopUp from '../components/ConfirmRidePopUp.jsx'
import { useEffect, useContext } from 'react'
import { SocketContext } from '../Context/SocketContext.jsx';

import  {CaptainDataContext}  from '../Context/CaptainContex.jsx';

import axios from 'axios'

const CaptainHome = () => {

    const [ ridePopupPanel, setRidePopupPanel ] = useState(false)
    const [ confirmRidePopupPanel, setConfirmRidePopupPanel ] = useState(false)

    const ridePopupPanelRef = useRef(null)
    const confirmRidePopupPanelRef = useRef(null)
    const [ ride, setRide ] = useState(null)

     const { socket } = useContext(SocketContext)
    const { captain } = useContext(CaptainDataContext)
    

    useEffect(() => {
        if (!captain || !captain._id) {
            console.error("Captain data is not available or captain._id is null");
            return;
        }

        const joinCaptain = () => socket.emit('join', {
            userId: captain._id,
            userType: 'captain'
        });
        if (socket.connected) joinCaptain();
        socket.on('connect', joinCaptain);
        
        // Defines a function that retrieves the captain's current location and sends it to the server evry 10 sec
        const updateLocation = () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(position => {
                    socket.emit('update-location-captain', {
                        userId: captain._id,
                        location: {
                            ltd: position.coords.latitude,
                            lng: position.coords.longitude
                        }
                    });
                });
            }
        };

        const locationInterval = setInterval(updateLocation, 10000);
        updateLocation();

        return () => {
            clearInterval(locationInterval);
            socket.off('connect', joinCaptain);
        };
    }, [socket, captain]); // Add navigate as a dependency

    useEffect(() => {
        const handleNewRide = (data, acknowledge) => {
            console.log(data);
            setRide(data);
            setRidePopupPanel(true);
            acknowledge?.({ received: true });
        };

        socket.on('new-ride', handleNewRide);

        return () => {
            socket.off('new-ride', handleNewRide);
        };
    }, [socket]);

    // async function confirmRide() {

    //     const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/ride/confirm`, {

    //         rideId: ride._id,
    //         captainId: captain._id,


    //     }, {
    //         headers: {
    //             Authorization: `Bearer ${localStorage.getItem('captainToken')}`
    //         }
    //     })
    //  console.log(response.data)
    //     setRidePopupPanel(false)
    //     setConfirmRidePopupPanel(true)

    // }

    async function confirmRide() {
  const captainToken = localStorage.getItem('captainToken');
  if (!captainToken) {
    console.error('Captain token not found in localStorage!');
    return;
  }

  try {
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/ride/confirm`, {
      rideId: ride._id,
      captainId: captain._id,
    }, {
      headers: {
        Authorization: `Bearer ${captainToken}`
      }
    });
    console.log(response.data);
    setRidePopupPanel(false);
    setConfirmRidePopupPanel(true);
  } catch (error) {
    console.error('Error confirming ride:', error.response?.data || error.message);
    // you can even show a popup or toast to user if you want
  }
}


    useGSAP(() => {
    gsap.to(ridePopupPanelRef.current,{
        y: ridePopupPanel ? 0 : "100%",
        duration:0.45,
        ease:"power3.out"
    })
},[ridePopupPanel])

   useGSAP(() => {
    gsap.to(confirmRidePopupPanelRef.current,{
        y: confirmRidePopupPanel ? 0 : "100%",
        duration:0.45,
        ease:"power3.out"
    })
},[confirmRidePopupPanel])

    return (
       
  <div className="relative h-screen w-full bg-gray-100 overflow-hidden">

    {/* Top Navbar */}
    <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-5">

      <div className="bg-white/90 backdrop-blur-md px-5 py-2 rounded-full shadow-lg">
        <h1 className="font-bold text-2xl text-black">
          Driver
        </h1>
      </div>

      <Link
        to="/captain-login"
        className="h-12 w-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-red-500 hover:text-white transition-all duration-300"
      >
        <i className="ri-logout-box-r-line text-xl"></i>
      </Link>

    </div>

    {/* Map */}
    <div className="h-[68vh] w-full">
      <img
        className="h-full w-full object-cover"
        src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif"
        alt=""
      />
    </div>

    {/* Captain Details Card */}
    <div className="absolute bottom-0 left-0 w-full bg-white rounded-t-[35px] shadow-2xl px-6 py-6">

      <CaptainDetails />

    </div>

    {/* Ride Popup */}
    <div
      ref={ridePopupPanelRef}
      className="fixed bottom-0 left-0 w-full translate-y-full z-50 bg-white rounded-t-[35px] shadow-2xl px-6 py-8"
    >
      <RidePopUp
        ride={ride}
        setRidePopupPanel={setRidePopupPanel}
        setConfirmRidePopupPanel={setConfirmRidePopupPanel}
        confirmRide={confirmRide}
      />
    </div>

    {/* Confirm Ride Popup */}
    <div
      ref={confirmRidePopupPanelRef}
      className="fixed bottom-0 left-0 w-full h-[92vh] translate-y-full z-[60] bg-white rounded-t-[35px] shadow-2xl"
    >
      <ConfirmRidePopUp
        ride={ride}
        setConfirmRidePopupPanel={setConfirmRidePopupPanel}
        setRidePopupPanel={setRidePopupPanel}
      />
    </div>

  </div>

    )
}

export default CaptainHome
