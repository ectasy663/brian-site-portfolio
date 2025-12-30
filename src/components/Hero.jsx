import React from 'react';

const Hero = () => {
    return (
        <section
            id="home"
            className="relative min-h-screen w-full flex items-center justify-start bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: "url('/bg.png')" }}
        >
            <div className="container mx-auto px-6 md:px-24 pt-34 relative z-10">

                {/* Top Badge */}
                <div>
                    <div className="inline-block bg-[#FFFFFF4D] backdrop-blur-md border border-white/20 text-white/80 px-4 py-1.5 rounded-full text-base uppercase tracking-[-0.02em] leading-none font-semibold font-['SF Pro','Inter','system-ui'] mb-10">
                        A Career Built on Clarity
                    </div>
                </div>

                {/* Main Headline */}
                <h1 className="text-[48px] md:text-[60px] lg:text-[72px] font-semibold font-['SF Pro','Inter','system-ui'] text-white leading-[52px] md:leading-[1.1] tracking-[-0.02em] max-w-4xl mb-16">
                    Can technology truly <br />
                    serve healthcare,{" "}
                    <span className="font-['Instrument Serif','serif'] italic font-normal text-[#FFFFFF6B] tracking-[-0.06em]">
                        – or –
                    </span>{" "}
                    <br />
                    does it just create more complexity?
                </h1>

                {/* Chat Bubbles Layout */}
                <div className="flex flex-col gap-6 max-w-xl">

                    {/* Bubble 1: Time */}
                    <div className="bg-white px-6 py-2.5 rounded-full w-fit shadow-xl flex items-center">
                        <span className="font-['SF Pro','Inter','system-ui'] font-normal text-[24px] leading-none tracking-[0] text-[#04050952]">
                            For&nbsp;
                        </span>
                        <span className="font-['SF Pro','Inter','system-ui'] font-semibold text-[24px] leading-none tracking-[0] text-[#0080FF]">
                            25+ years,..
                        </span>
                    </div>

                    {/* Bubble 2: Introduction with Avatar */}
                    <div className="flex items-end gap-4 ml-4 md:ml-10">
                        <div className="w-12 h-12 rounded-full border-2 border-white shadow-lg shrink-0 overflow-hidden bg-slate-200">
                            <img src="/sir.png" alt="avatar" className="w-full h-full object-cover" />
                        </div>
                        <div className="bg-white p-6 md:p-8 rounded-[35px] rounded-bl-none shadow-2xl max-w-xl">
                            <p className="text-black font-semibold text-lg leading-relaxed">
                                I've been navigating <span className="text-[#04050952]">the</span> space between
                                people, technology,<span className="text-[#04050952]"> & </span>
                                the realities of healthcare.
                            </p>
                        </div>
                    </div>

                    {/* Bubble 3: Story Response */}
                    <div className="flex items-end gap-4 ml-10 md:ml-52">
                        <div className="bg-[#0080FF] text-white px-8 py-5 rounded-[35px] rounded-br-none shadow-2xl border border-white/10">
                            <p className="text-lg font-medium">This website is the story of that journey...</p>
                        </div>
                        <div className="w-12 h-12 rounded-full border-2 border-white shadow-lg shrink-0 overflow-hidden bg-slate-200">
                            <img src="/sir.png" alt="avatar" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
                <br />
                <br />
            </div>
        </section>
    );
};

export default Hero;