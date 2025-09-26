import React from "react";
import { FaLaptopCode, FaMobileAlt, FaPaintBrush } from "react-icons/fa";
import ServicesCard from "../components/ServicesCard";

const Services = () => {
  const services = [
    {
      icon: <FaLaptopCode className="text-4xl text-blue-500 group-hover:text-white transition-colors duration-300" />,
      title: "Web Development",
      description:
        "We build scalable, modern, and responsive websites tailored to your business needs.",
    },
    {
      icon: <FaMobileAlt className="text-4xl text-green-500 group-hover:text-white transition-colors duration-300" />,
      title: "App Development",
      description:
        "Custom mobile apps with high performance and seamless user experience for iOS and Android.",
    },
    {
      icon: <FaPaintBrush className="text-4xl text-pink-500 group-hover:text-white transition-colors duration-300" />,
      title: "UI/UX Design",
      description:
        "Creative and user-friendly designs that improve usability and engage your audience.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50 to-gray-100 py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 tracking-tight">
          Our <span className="text-blue-600">Services</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-14 text-lg">
          Explore the wide range of services we offer to help your business grow
          digitally and stand out in the competitive market.
        </p>

        {/* Cards */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white shadow-lg rounded-2xl p-8 flex flex-col items-center text-center 
              hover:bg-blue-600 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 ease-in-out"
            >
              {/* Icon */}
              <div className="mb-5 flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 group-hover:bg-white transition-colors duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-white transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 group-hover:text-gray-200 transition-colors duration-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
