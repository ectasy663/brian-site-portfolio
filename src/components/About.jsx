import React from 'react';

const About = () => {
  return (
    <section className="relative w-full bg-white pt-10 md:pt-5 overflow-hidden">
      <div className="mx-auto px-6 md:pr-12 lg:pr-10">
        {/* flex-col on mobile, flex-row on desktop */}
        <div className="flex flex-col md:flex-row items-center md:items-end gap-8 lg:gap-20">

          {/* 1. THE HEADING (Mobile Only) */}
          <h2 className="md:hidden text-4xl sm:text-5xl font-serif leading-tight text-black text-center order-1">
            <span className="italic text-[#0080FF80] font-light">Meet</span> BRIAN DAMIANI
          </h2>

          {/* 2. THE IMAGE */}
          <div className="w-full md:w-1/2 flex justify-start items-end order-2">
            <div className="relative w-full max-w-4xl">
              <img
                src="/user.png"
                alt="Brian Damiani"
                className="w-full h-auto object-cover block mt-auto grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

          {/* 3. THE CONTENT BLOCK */}
          <div className="w-full md:w-1/2 pb-16 md:pb-24 relative text-center md:text-left order-3">
            
            {/* Decorative L-Shaped Line (Desktop Only) */}
            <div className="absolute -mt-4 -top-40 right-0 hidden lg:flex flex-col items-end opacity-100">
              <div
                className="w-[2px] h-[210px]"
                style={{ background: 'linear-gradient(180deg, #0A2C69 0%, #0080FF 100%)' }}
              ></div>
              <div
                className="w-[60px] h-[2px]"
                style={{ background: 'linear-gradient(90deg, #0A2C69 0%, #0080FF 100%)' }}
              ></div>
            </div>

            <div className="space-y-4 md:space-y-2 max-w-2xl mx-auto md:mx-0">
              {/* Heading (Desktop Only) */}
              <h2 className="hidden md:block text-5xl md:text-6xl font-serif leading-tight text-black">
                <span className="italic text-[#0080FF80] font-light">Meet</span> BRIAN DAMIANI
              </h2>

              {/* Subheading */}
              <h3 className="font-serif italic text-2xl sm:text-3xl md:text-[40px] leading-tight text-slate-800 md:ml-14">
                That journey above? <span className="text-[#0080FF] font-normal">&nbsp;It's mine.</span>
              </h3>

              {/* Description */}
              <p className="font-sans font-normal text-lg md:text-[24px] md:leading-[28px] tracking-[0.02em] text-slate-600 md:text-right max-w-xl mx-auto md:ml-auto">
                25+ years transforming healthcare IT. From engineering to leadership.
                From crisis management to strategic transformation. From building
                systems to building cultures. Today, he partners with healthcare
                organizations that need CIO-level expertise without the full-time commitment.
              </p>

              {/* Button */}
              <div className="pt-6 flex justify-center md:justify-end">
                <button className="group flex items-center gap-3 bg-[#0080FF1F] hover:bg-blue-600 text-[#0080FF] hover:text-white px-8 py-3 rounded-full transition-all duration-300 shadow-sm">
                  <span className="font-semibold text-lg">Know More</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;