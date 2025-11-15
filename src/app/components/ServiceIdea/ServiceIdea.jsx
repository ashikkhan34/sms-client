"use client";
import Image from "next/image";
import { motion } from "framer-motion";

// Images import
import heroImg from "../../../../public/image/s2.jpg";
import idea1 from "../../../../public/image/s1.jpg";
import idea2 from "../../../../public/image/s2.jpg";
import idea3 from "../../../../public/image/s.jpg";

export default function ServiceIdea() {
  const ideas = [
    {
      title: "Smart Home Services",
      description:
        "Integrate IoT devices to create a smarter, more efficient home environment, allowing users to control everything remotely.",
      image: idea1,
    },
    {
      title: "Eco-friendly Solutions",
      description:
        "Focus on sustainable and eco-friendly services that reduce carbon footprint and promote green living.",
      image: idea2,
    },
    {
      title: "On-demand Assistance",
      description:
        "Provide instant access to professionals for home repairs, cleaning, and maintenance with just a few taps.",
      image: idea3,
    },
  ];

  const features = [
    "Innovative & user-centric concepts",
    "Seamless mobile and web experience",
    "High scalability and performance",
    "Customer satisfaction focus",
    "Advanced analytics & insights",
  ];

  return (
    <section className="w-full bg-gray-50">
      {/* Hero Section */}
      <div className="relative w-full h-[80vh] md:h-screen flex items-center justify-center">
        <Image
          src={heroImg}
          alt="Hero Image"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Innovative Service Ideas
          </h1>
          <p className="text-lg md:text-2xl text-white max-w-2xl mx-auto drop-shadow-md">
            Creative solutions to improve your business and customer experience.
          </p>
        </motion.div>
      </div>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto mt-16 px-6 md:px-0"
      >
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Key Features
        </h2>
        <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
          Explore the main characteristics that make our services innovative and efficient.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition cursor-pointer"
            >
              <h3 className="text-lg font-semibold text-gray-800">{feature}</h3>
              <p className="text-gray-500 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros.
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Ideas / Details Sections */}
      <div className="mt-20 space-y-28">
        {ideas.map((idea, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            className={`max-w-6xl mx-auto flex flex-col ${
              idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            } items-center gap-12 px-6 md:px-0`}
          >
            {/* Image */}
            <div className="relative w-full md:w-1/2 h-72 md:h-96 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={idea.image}
                alt={idea.title}
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Content */}
            <div className="md:w-1/2 space-y-6">
              <h3 className="text-3xl font-bold text-gray-800">{idea.title}</h3>
              <p className="text-gray-600 text-lg">{idea.description}</p>
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg transition">
                Learn More
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call To Action Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-600 py-24"
      >
        <div className="max-w-4xl mx-auto text-center text-white px-6">
          <h2 className="text-4xl md:text-5xl font-bold">Start Your Own Service</h2>
          <p className="mt-4 text-lg md:text-xl">
            Join us today and explore endless possibilities to launch your innovative services.
          </p>
          <button className="mt-8 px-10 py-4 bg-white text-blue-600 font-semibold rounded-2xl shadow-lg hover:shadow-xl transition">
            Get Started
          </button>
        </div>
      </motion.div>
    </section>
  );
}
