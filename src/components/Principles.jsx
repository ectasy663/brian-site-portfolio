import React from 'react';

const Principle = () => {
  const principles = [
    {
      title: "Culture Drives Strategy",
      description: "Teams succeed when people align first, not technology.",
      position: "md:top-[-10%] md:right-[5%]",
      isCenter: false
    },
    {
      title: "Clarity Over Complexity",
      description: "Clear, simple insight leads to confident decisions.",
      position: "md:top-1/2 md:-translate-y-1/2 md:right-[-15%]",
      isCenter: true
    },
    {
      title: "Technology Serves the Business",
      description: "Technology works only when tied directly to business goals.",
      position: "md:bottom-[-10%] md:right-[5%]",
      isCenter: false
    }
  ];

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden md:py-24">

      {/* Background Image Logic */}
      <div className="absolute inset-0 z-0">
        {/* Mobile Background (Hidden on md and up) */}
        <img
          src="/work1.png"
          alt="background mobile"
          className="w-full h-full object-cover block md:hidden"
        />
        {/* Desktop Background (Hidden below md) */}
        <img
          src="/work.png"
          alt="background desktop"
          className="w-full h-full object-cover hidden md:block"
        />
        {/* Subtle Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-white/40 md:bg-transparent" />
      </div>

      <div className="container mx-auto px-6 lg:px-24 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between min-h-[600px]">

          {/* Left Side: Main Title */}
          <div className="w-full md:w-1/2 mb-16 md:mb-0">
            <h2 className="text-5xl md:text-7xl lg:text-7xl font-serif text-[#1A1A1A] leading-[1.1] text-center md:text-left">
              <span className="italic block mb-2 font-light">Principles That</span>
              <span className="font-semibold block md:ml-4">Shape My Work.</span>
            </h2>
          </div>

          {/* Right Side: Principles List */}
          <div className="relative w-full md:w-1/2 flex flex-col gap-10 md:gap-0 md:h-[500px] md:justify-center">
            {principles.map((item, index) => (
              <div
                key={index}
                className={`relative md:absolute w-full md:max-w-[320px] lg:max-w-[400px] group ${item.position} transition-all duration-500`}
              >
                {/* Title */}
                <h3 className={`text-3xl md:text-4xl font-serif mb-2 leading-tight transition-colors duration-300 text-center md:text-left ${item.isCenter ? "text-[#1A1A1A]" : "text-[#1A1A1A]/80 md:opacity-40"
                  }`}>
                  {item.title}
                </h3>

                {/* Description */}
                <p className={`text-lg md:text-xl leading-snug font-light transition-colors duration-300 text-center md:text-left ${item.isCenter ? "text-[#1A1A1A]/70" : "text-[#1A1A1A]/50 md:opacity-40"
                  }`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Principle;