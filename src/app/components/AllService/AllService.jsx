"use client";
import { fetchServices } from "@/app/Redux/serviceSlice";
import Image from "next/image";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function AllService() {
  const dispatch = useDispatch();

  const { services, loading, error } = useSelector((state) => state.service);
  

  
  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  if (loading) {
    return <p className="text-center mt-10">Loading services...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 mt-10">Error: {error}</p>;
  }

  if (services.length === 0) {
    return <p className="text-center mt-10">No services available</p>;
  }
  return (
    <div className="relative justify-center flex -mt-26">
      <div className="w-2/3 h-52">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
          {services?.map((service) => (
            <div
              key={service._id}
              className="relative  rounded-lg overflow-hidden shadow-lg group cursor-pointer"
            >
              <Image
                width={400}
                height={200}
                src={service?.image || "/placeholder.png"}
                alt={service.title}
                className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-110"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0  bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white text-center p-4">
                <h2 className="text-lg text-black font-bold">{service.title}</h2>
                <p className="mt-1 text-black font-semibold">Price: {service.price} BDT</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
