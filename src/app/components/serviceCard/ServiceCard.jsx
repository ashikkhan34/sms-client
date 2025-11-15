"use client";
import { fetchServices } from "@/app/Redux/serviceSlice";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

export default function ServiceCard() {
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
    <div className="py-10">
      <h1 className="text-4xl py-6 font-bold text-blue-600 underline text-center ">Most Favorite Services</h1>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
        {services?.map((service) => (
          <Link href={`/ServiceDetails/${service._id}`} key={service._id}>
            <div
            className="relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg group cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Image Section */}
            <div className="overflow-hidden relative">
              <Image
                width={400}
                height={250}
                src={service?.image || "/placeholder.png"}
                alt={service.title}
                className="w-full h-56 object-cover rounded-t-2xl transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // parent click prevent
                    toast.success(`${service.title} added to cart!`);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-5 py-2 rounded-full text-sm font-semibold hover:from-indigo-600 hover:to-blue-700 transition-transform transform hover:scale-105 shadow-md"
                >
                  🛒 Add to Cart
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="p-5">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors">
                {service.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                {service.category}
              </p>
              <p className="mt-2 font-semibold text-indigo-600">
                💰 {service.price} BDT
              </p>
              <div className="flex items-center justify-between mt-3 text-sm text-gray-500 dark:text-gray-400">
                <p>
                  ⭐{" "}
                  {service.averageRating
                    ? service.averageRating.toFixed(1)
                    : "N/A"}
                </p>
                <p>{service.isActive ? "🟢 Active" : "🔴 Inactive"}</p>
              </div>
            </div>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
