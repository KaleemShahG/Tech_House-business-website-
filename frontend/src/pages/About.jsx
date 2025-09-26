import React from "react";
import { Target, Eye, Star } from "lucide-react";

const About = () => {
  return (
    <section className="relative bg-gradient-to-b from-gray-50 via-white to-gray-100 py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6">
          About <span className="text-blue-600">Us</span>
        </h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto mb-12 text-lg">
          We are a modern business solutions company committed to delivering
          high-quality digital services. Our team specializes in creating
          innovative websites, scalable software, and tailored solutions that
          help businesses grow in the digital world.
        </p>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div className="bg-white shadow-md p-8 rounded-2xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Our Mission</h3>
            <p className="text-gray-600">
              Helping businesses achieve digital success with modern solutions.
            </p>
          </div>

          <div className="bg-white shadow-md p-8 rounded-2xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <Eye className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To be a trusted global leader in innovation and technology.
            </p>
          </div>

          <div className="bg-white shadow-md p-8 rounded-2xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Our Values</h3>
            <p className="text-gray-600">
              Innovation, quality, integrity, and customer satisfaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
