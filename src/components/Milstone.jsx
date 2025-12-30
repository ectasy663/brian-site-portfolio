import React from 'react';

const Milestones = () => {
  const data = [
    {
      year: "2016",
      title: "Turned Around a Failing IT Organization.",
      description: "Brian rebuilt trust, fixed critical outages, and created a predictable operating rhythm that transformed chaos into stability.",
    },
    {
      year: "2018",
      title: "Delivered a Multi-Year Roadmap That Actually Shipped.",
      description: "",
    },
    {
      year: "2020",
      title: "Modernized Legacy Systems Without Disruption.",
      description: "",
    },
    {
      year: "2022",
      title: "Built a High-Performing, Human-Centered Tech Culture.",
      description: "",
    },
  ];

  return (
    <div className="py-24 bg-[#1a365d] flex items-center justify-center p-8 font-serif">
      <div className="max-w-6xl w-full border-t border-l border-white/20 pt-12 pl-8 relative">
        
        {/* Decorative Lines (Desktop Only) */}
        <div className="absolute mt-18 -top-40 right-0 hidden lg:flex flex-col items-end">
          <div className="w-[1px] h-[88px] bg-white/20"></div>
          <div className="w-[1px] h-[2px] bg-white/20"></div>
        </div>

        {/* Top Header Label */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1a365d] px-6">
          <h2 className="text-white text-2xl italic font-light tracking-wide whitespace-nowrap">
            Milestones That Moved the <span className="font-bold not-italic">Needle</span>
          </h2>
        </div>

        {/* Timeline Items */}
        <div className="space-y-16 py-10">
          {data.map((item, index) => (
            <div
              key={index}
              className="relative flex items-start group"
            >
              {/* Year & Horizontal Connector */}
              <div className="absolute -left-[32px] top-4 flex items-center">
                <div className="w-8 h-[1px] bg-white/40"></div>
                <span className="ml-4 text-white/70 text-sm font-sans tracking-widest">
                  {item.year}
                </span>
              </div>

              {/* Text Content */}
              <div className="ml-24 max-w-6xl">
                <h3 className="text-white text-4xl md:text-5xl leading-tight font-medium mb-4">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-white/70 text-lg leading-relaxed font-sans max-w-xl">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Milestones;