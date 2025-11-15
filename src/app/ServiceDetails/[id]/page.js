"use client";
import { fetchServiceById } from "@/app/Redux/serviceSlice";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";

const ServiceDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedService, loading, error } = useSelector(
    (state) => state.service
  );

  useEffect(() => {
    if (id) dispatch(fetchServiceById(id));
  }, [id, dispatch]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="animate-spin h-14 w-14 border-t-4 border-blue-500 rounded-full"></div>
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-600 text-lg mt-16">
        ❌ Unable to load service details
      </div>
    );

  if (!selectedService) return null;

  const {
    title,
    description,
    image,
    price,
    duration,
    location,
    providerId,
    requiredMaterials,
    averageRating,
    totalBookings,
  } = selectedService;

  return (
    <section className="relative w-full">
      {/* Top Hero Image */}
      <div className="relative w-full h-96 md:h-[500px]">
        <Image
          src={image || "/placeholder.jpg"}
          alt={title}
          fill
          className="object-cover object-center"
        />
        {/* Optional overlay */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Details Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 -mt-20 bg-white rounded-t-3xl shadow-2xl px-6 md:px-16 lg:px-24 pb-16"
      >
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-6">
          {title}
        </h1>
        <p className="mt-4 text-gray-600 text-lg">{description}</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          {[
            { label: "Price", value: `৳${price}` },
            { label: "Duration", value: duration },
            { label: "Rating", value: `${averageRating}` },
            { label: "Bookings", value: totalBookings },
          ].map((info, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-500 text-sm">{info.label}</p>
              <p className="font-semibold text-lg text-gray-800 mt-1">
                {info.value}
              </p>
            </div>
          ))}
        </div>

        {/* Required Materials */}
        {requiredMaterials?.length > 0 && (
          <div className="mt-8">
            <h3 className="text-gray-700 font-semibold mb-2">Required Materials</h3>
            <ul className="ml-5 list-disc text-gray-600 space-y-1">
              {requiredMaterials.map((mat, i) => (
                <li key={i}>{mat}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Provider Info */}
        {providerId && (
          <div className="mt-10 flex flex-col md:flex-row items-center md:items-start gap-4 p-6 bg-gray-50 rounded-2xl shadow-md">
            <Image
              src={providerId.profileImg || "/avatar.png"}
              alt={providerId.businessName}
              width={70}
              height={70}
              className="rounded-full border object-cover"
            />
            <div>
              <h4 className="font-semibold text-gray-800 text-lg">{providerId.businessName}</h4>
              <p className="text-sm text-gray-600">{providerId.coverageArea}</p>
              <p className="text-xs text-gray-500">
                Availability: {providerId.availableTime?.start} - {providerId.availableTime?.end}
              </p>
            </div>
          </div>
        )}

        {/* Add to Cart Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 w-full md:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-lg flex items-center justify-center gap-2 font-semibold transition"
        >
          <ShoppingCart size={22} /> Add to Cart
        </motion.button>
      </motion.div>
    </section>
  );
};

export default ServiceDetails;
