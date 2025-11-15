"use client";

import dynamic from "next/dynamic";
import { fetchProviders } from "@/app/Redux/providerSlice";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

function AllProviderComponent() {
  const dispatch = useDispatch();
  const { providers, loading, error } = useSelector((state) => state.provider);
  console.log(providers.data)

  useEffect(() => {
    dispatch(fetchProviders());
  }, [dispatch]);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!providers?.length)
    return <p className="text-center text-red-500 p-20">Provider not found</p>;

  return (
    <div>
      <h1 className="text-center text-4xl text-blue-700 font-bold underline">
        Providers are Available
      </h1>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
        {providers.map((provider) => (
          <Link href={`/ProviderDetails/${provider._id}`} key={provider._id}>
            <div className="relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg group cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              {/* Image Section */}
              <div className="overflow-hidden relative">
                <Image
                  width={400}
                  height={250}
                  src={provider?.profileImg || "/placeholder.png"}
                  alt={provider.businessName || "Provider"}
                  className="w-full h-56 object-cover rounded-t-2xl transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toast.success(`${provider.businessName} added to cart!`);
                    }}
                    className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-5 py-2 rounded-full text-sm font-semibold hover:from-indigo-600 hover:to-blue-700 transition-transform transform hover:scale-105 shadow-md"
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
              <div className="p-5">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors">
                  {provider.businessName}
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  {provider.coverageArea}
                </p>
                <p className="mt-2 font-semibold text-indigo-600">
                  💰 {provider.earnings} BDT
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// 🧠 Disable SSR for this component
export default dynamic(() => Promise.resolve(AllProviderComponent), {
  ssr: false,
});
