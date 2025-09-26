function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-md">
            Your next big <br /> idea starts here 
          </h1>
          <p className="mt-6 text-lg text-gray-100 max-w-md mx-auto md:mx-0">
            The ideal framework to learn how to manage all aspects of startup
            and grow your business digitally.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/services"
              className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 shadow-md transition"
            >
              Start for Free
            </a>
            <a
              href="/about"
              className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right Image / Illustration */}
        <div className="flex justify-center md:justify-end">
          <img
            src="https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80"
            alt="Hero Illustration"
            className="w-80 md:w-[400px] lg:w-[480px] drop-shadow-2xl rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
