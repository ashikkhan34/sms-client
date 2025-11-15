"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
// import { useAppSelector } from "@/redux/hooks"; // redux থেকে user data
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  //   const user = useAppSelector((state) => state.user.userData);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Providers", path: "/providers" },
    { name: "Bookings", path: "/bookings" },
    { name: "Dashboard", path: "/dashboard" },
  ];
  useEffect(() => {
    // route change হলে async ভাবে menu বন্ধ করবো
    setTimeout(() => {
      setMenuOpen(false);
    }, 0);
  }, [pathname]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50  shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold text-blue-600 "
          >
            SmartService
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`${
                  pathname === link.path
                    ? "text-red-600 border-b-4 font-semibold"
                    : "text-blue-700"
                } hover:text-blue-500 transition`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* User / Auth */}
          {/* <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-gray-700 dark:text-gray-300">
                  👋 {user.name || "User"}
                </span>
                <button className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Login
              </Link>
            )}
          </div> */}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-gray-700 dark:text-gray-200"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800"
          >
            <div className="flex flex-col space-y-3 px-6 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`${
                    pathname === link.path
                      ? "text-blue-600 dark:text-blue-400 font-semibold"
                      : "text-gray-700 dark:text-gray-200"
                  } hover:text-blue-500 transition`}
                >
                  {link.name}
                </Link>
              ))}

              {/* {user ? (
                <button className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition">
                  Logout
                </button>
              ) : (
                <Link
                  href="/login"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center hover:bg-blue-700 transition"
                >
                  Login
                </Link>
              )} */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
