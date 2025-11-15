"use client"
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {motion} from 'framer-motion'

export default function Hero() {
  return (
    <div className="relative w-full h-screen">
      <Image
        src="/image/hero.jpg"
        alt="Hero Background"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className=""
        >
          <h1 className="text-4xl md:text-6xl text-center text-pink-700 font-bold leading-tight">
            Manage <span className="text-yellow-300">Services</span> <br /> Effortlessly & Fast
          </h1>
          <p className="mt-4 text-lg text-blue-100 text-center">
            Book trusted professionals for your daily needs — from home cleaning to car repair.  
            Your one-stop solution for every service.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-center">
            <Link
              href="/services"
              className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-xl hover:bg-yellow-300 transition-all"
            >
              Book a Service
            </Link>
            <Link
              href="/provider/register"
              className="border border-yellow-300 text-yellow-300 px-6 py-3 rounded-xl hover:bg-yellow-300 hover:text-gray-900 transition-all"
            >
              Become a Provider
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
