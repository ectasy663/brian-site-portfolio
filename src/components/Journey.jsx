import React from "react";
import hand3 from "../assets/Hand 3d  3.png";

const JourneySection = () => {
    const steps = [
        {
            id: "01.",
            role: "THE ENGINEER",
            headline: (
                <>
                    From Code <span className="font-light text-white/50">→</span> Core Systems.
                </>
            ),
            description:
                "I began my career at a healthcare software company, quickly moving from writing code to leading engineering. That experience taught me a simple truth: without understanding how systems are built, you cannot truly fix them.",
        },
        {
            id: "02.",
            role: "THE BRIDGE",
            headline: "Where Technology Meets Reality.",
            description:
                "I moved from building software to working directly with the healthcare organizations using it every day. That shift revealed that most issues were operational or cultural, not technical—so I focused on turning technical complexity into clear, measurable business outcomes.",
            image: "/left.png",
            imagePosition: "left",
            layout: "imageLeft"
        },
        {
            id: "03.",
            role: "THE LEADER",
            headline: "Leading Through Crisis and Change.",
            description:
                "I began my career at a healthcare software company, quickly moving from writing code to leading engineering. That experience taught me a simple truth: without understanding how systems are built, you cannot truly fix them.",
            image: "/right.png",
            imagePosition: "right"
        },
        {
            id: "04.",
            role: "THE CONSULTANT",
            headline: "Scaling Experience Into Impact.",
            description:
                "I joined a consulting firm, built new offerings, trained teams, and helped grow revenue by 40%. More clients, more environments, more challenges—each one adding to a playbook that would later become my own methodology. I learned how to scale excellence without diluting it.",
        },
        {
            id: "05.",
            role: "THE ENTREPRENEUR",
            headline: "Wendigo Advisors Begins.",
            description:
                "I began my career at a healthcare software company, quickly moving from writing code to leading engineering. That experience taught me a simple truth: without understanding how systems are built, you cannot truly fix them.",
        },
    ];

    return (
        <section className="relative w-full bg-[#0A2C69] text-white py-12 md:py-20 px-4 md:px-6 overflow-hidden font-sans">
            <div className="max-w-7xl mx-auto relative z-10 pl-2 md:pl-4 lg:pl-0">

                {/* Main Vertical Line Container */}
                <div className="relative border-l border-white/20 ml-[calc(0.5rem-2px)] md:ml-[calc(1rem-35px)] lg:ml-[calc(3rem-35px)]">

                    {/* Header */}
                    <div className="flex items-center mb-16 md:mb-24 lg:mb-32">
                        <div className="w-8 md:w-12 lg:w-20 h-px bg-white/20"></div>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl ml-4 md:ml-6 lg:ml-8">
                            <span className="font-sans text-white/40 font-normal mr-2 md:mr-3">The</span>
                            <span className="font-serif italic text-white">Journey.</span>
                        </h2>
                    </div>

                    {/* Steps */}
                    <div className="flex flex-col pb-12 md:pb-20">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className={
                                    `relative ${index === steps.length - 1
                                        ? ""
                                        : step.layout === "imageLeft"
                                            ? "mb-20 md:mb-32 lg:mb-40"
                                            : step.id === "03."
                                                ? "mb-32 md:mb-48 lg:mb-64"
                                                : "mb-16 md:mb-24 lg:mb-32"
                                    }`
                                }
                            >
                                {/* Number Row */}
                                {step.layout === "imageLeft" || step.id === "04." ? (
                                    <div className={`relative flex items-center ${step.id === "04."
                                            ? "[--journey-indent:calc(1.5rem+1rem)] md:[--journey-indent:calc(3rem+2rem+0.5rem)] lg:[--journey-indent:calc(5rem+2rem+24rem-30px)]"
                                            : "[--journey-indent:calc(1.5rem+1rem)] md:[--journey-indent:calc(3rem+2rem+14rem)] lg:[--journey-indent:calc(5rem+2rem+18rem)]"
                                        }`}>
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-px bg-white/20 w-[calc(var(--journey-indent)-1.5rem)] md:w-[calc(var(--journey-indent)-2.5rem)]" />
                                        <div className="pl-[var(--journey-indent)] flex items-center gap-2 md:gap-3 lg:gap-4 relative z-10">
                                            <span className="font-['Instrument_Serif'] text-3xl md:text-4xl lg:text-5xl text-white leading-none">{step.id}</span>
                                            <span
                                                className="text-[12px] md:text-[14px] lg:text-[16px] leading-[1] tracking-[0.02em] uppercase text-white/80"
                                                style={{ fontFamily: "SF Pro, SF Pro Text, SF Pro Display, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif", fontWeight: 510 }}
                                            >
                                                {step.role}
                                            </span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center">
                                        <div className="w-8 md:w-12 lg:w-20 h-px bg-white/20"></div>
                                        <div className="flex items-center gap-2 md:gap-3 lg:gap-4 ml-4 md:ml-6 lg:ml-10">
                                            <span className="font-['Instrument_Serif'] text-3xl md:text-4xl lg:text-5xl text-white leading-none">{step.id}</span>
                                            <span
                                                className="text-[12px] md:text-[14px] lg:text-[16px] leading-[1] tracking-[0.02em] uppercase text-white/80"
                                                style={{ fontFamily: "SF Pro, SF Pro Text, SF Pro Display, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif", fontWeight: 510 }}
                                            >
                                                {step.role}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* Content */}
                                <div
                                    className={
                                        step.layout === "imageLeft"
                                            ? "mt-6 md:mt-8 lg:mt-10 relative z-10 [--journey-indent:calc(1.5rem+1rem)] md:[--journey-indent:calc(3rem+2rem+14rem)] lg:[--journey-indent:calc(5rem+2rem+18rem)] pl-[var(--journey-indent)]"
                                            : step.id === "04."
                                                ? "mt-6 md:mt-8 relative z-10 [--journey-indent:calc(1.5rem+1rem)] md:[--journey-indent:calc(3rem+2rem+0.5rem)] lg:[--journey-indent:calc(5rem+2rem+24rem-30px)] pl-[var(--journey-indent)]"
                                                : "mt-6 md:mt-8 relative z-10 [--journey-indent:calc(1.5rem+1rem)] md:[--journey-indent:calc(3rem+2rem+0.5rem)] lg:[--journey-indent:calc(5rem+2rem+0.5rem)] pl-[var(--journey-indent)]"
                                    }
                                >
                                    {step.layout === "imageLeft" && (
                                        <div className="absolute left-[calc(50%-50vw)] top-[-6px] hidden md:block opacity-75 pointer-events-none z-0">
                                            <img
                                                src={step.image}
                                                alt=""
                                                className="w-[530px] h-auto object-contain"
                                            />
                                        </div>
                                    )}

                                    {/* Headline */}
                                    <h3
                                        className={
                                            `relative z-10 font-['Instrument_Serif'] font-normal text-2xl md:text-4xl lg:text-5xl xl:text-[72px] leading-[1.2] md:leading-[1.15] lg:leading-[1.1] xl:leading-[76px] tracking-normal text-white ${step.layout === "imageLeft" ? "mb-8 md:mb-12 lg:mb-16" : step.id === "03." ? "mb-12 md:mb-16 lg:mb-24" : "mb-6 md:mb-8 lg:mb-12"
                                            }`
                                        }
                                    >
                                        {step.headline}
                                    </h3>

                                    {/* Description */}
                                    <p
                                        className={
                                            step.layout === "imageLeft"
                                                ? "relative z-10 font-normal not-italic text-base md:text-xl lg:text-2xl xl:text-[28px] leading-[1.4] md:leading-[1.35] lg:leading-[1.3] xl:leading-[32px] tracking-[0.02em] text-white opacity-100 w-full md:w-[650px] md:min-h-[192px]"
                                                : "relative z-10 font-normal not-italic text-base md:text-xl lg:text-2xl xl:text-[28px] leading-[1.4] md:leading-[1.35] lg:leading-[1.3] xl:leading-[32px] tracking-[0.02em] text-white opacity-100 max-w-3xl"
                                        }
                                        style={{ fontFamily: "SF Pro, SF Pro Text, SF Pro Display, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif" }}
                                    >
                                        {step.description}
                                    </p>
                                </div>

                                {/* Side Images */}
                                {step.image && step.layout !== "imageLeft" && (
                                    <div className={`absolute top-1/2 -translate-y-1/2 ${step.imagePosition === 'left'
                                            ? '-left-24 md:-left-48 w-64 md:w-96'
                                            : step.image === '/right.png'
                                                ? 'right-[calc(50%-50vw)] w-96 md:w-[550px]'
                                                : 'right-0 md:-right-20 w-64 md:w-96 translate-x-1/4'
                                        } hidden md:block ${step.image === '/right.png' ? 'opacity-100 -translate-y-[30px]' : 'opacity-40'} pointer-events-none z-0`}>
                                        <img src={step.image} alt="" className="w-full h-auto object-contain" />
                                    </div>
                                )}

                                {/* Blocker to hide vertical line after last step */}
                                {index === steps.length - 1 && (
                                    <div
                                        className="absolute left-[-2px] w-1 bg-[#0A2C69] top-[14px] md:top-[18px] lg:top-[24px]"
                                        style={{
                                            height: 'calc(100% + 5rem)'
                                        }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JourneySection;