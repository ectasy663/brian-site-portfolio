import React from 'react';

// Puzzle SVG Component
const PuzzleSVG = ({ className }) => (
    <svg viewBox="0 0 100 100" className={`absolute pointer-events-none ${className}`} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1">
        <path d="M30,0 H70 C70,10 80,10 80,0 H100 V30 C90,30 90,40 100,40 V70 C90,70 90,80 100,80 V100 H70 C70,90 60,90 60,100 H30 C30,90 20,90 20,100 H0 V70 C10,70 10,60 0,60 V30 C10,30 10,20 0,20 V0 H30" />
    </svg>
);

const AboutPage = () => {
    return (
        <div className="w-full bg-white overflow-x-hidden">
            {/* SECTION 1: Hero Section */}
            <section className="h-screen w-full bg-[#0B2B5C] relative overflow-hidden flex items-center justify-center px-5 md:px-16 lg:px-24">
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(ellipse 100% 60% at 50% 0%, #2563EB 0%, #1E3A8A 40%, #0B2B5C 100%)',
                    }}
                />

                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <PuzzleSVG className="w-[140px] h-[140px] md:w-[280px] md:h-[280px] top-[15%] left-[8%]" />
                    <PuzzleSVG className="w-[100px] h-[100px] md:w-[200px] md:h-[200px] top-[45%] left-[5%]" />
                    <PuzzleSVG className="w-[160px] h-[160px] md:w-[320px] md:h-[320px] top-[10%] right-[15%]" />
                    <PuzzleSVG className="w-[120px] h-[120px] md:w-[240px] md:h-[240px] top-[50%] right-[25%]" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16">
                        <div className="flex items-center gap-4">
                            <span className="text-7xl md:text-8xl font-serif text-white leading-none">00.</span>
                            <span
                                style={{
                                    fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                                    fontWeight: 510,
                                    fontSize: '16px',
                                    lineHeight: '100%',
                                    letterSpacing: '2%',
                                    textTransform: 'uppercase',
                                    color: 'rgba(255, 255, 255, 0.9)'
                                }}
                            >About</span>
                        </div>

                        <div className="flex-1 text-center md:pl-8">
                            <h1
                                className="text-white text-[48px] md:text-[64px] leading-[1.1] md:leading-[74px] text-center md:text-left"
                                style={{
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 400,
                                    letterSpacing: '0%',
                                }}
                            >
                                <span className="text-white">I help</span>{' '}
                                <span className="text-white/50">Healthcare Leaders</span>
                                <br />
                                <span className="text-white/35">make confident decisions</span>
                                <br />
                                <span className="text-white/20">about technology.</span>
                            </h1>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-12 right-12 z-10">
                    <span className="text-white/50 text-xs tracking-[0.4em] uppercase italic">(Scroll Down)</span>
                </div>
            </section>

            {/* SECTION 2: Who I Am - Redesigned */}
            <section className="relative w-full overflow-hidden px-5 md:px-16 lg:px-24 pt-10 md:pt-64 pb-10 md:pb-128 flex flex-col justify-center items-center"
                style={{
                    background: 'linear-gradient(to bottom, #7da2c5 0%, #f0f4f8 100%)'
                }}
            >
                {/* Horizon Ripple Effect - 4 Concentric Circles */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <div className="rounded-full border border-[#FFFFFF52] bg-[#FFFFFF1A] opacity-90 w-[1600px] h-[1600px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    <div className="rounded-full border border-[#FFFFFF52] bg-[#FFFFFF1A] opacity-80 w-[1800px] h-[1800px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    <div className="rounded-full border border-[#FFFFFF52] bg-[#FFFFFF1A] opacity-70 w-[2000px] h-[2000px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    <div className="rounded-full border border-blue-100 opacity-60 w-[2600px] h-[2600px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    <div className="rounded-full border border-blue-50 opacity-50 w-[3400px] h-[3400px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    <div className="rounded-full border border-white opacity-40 w-[4400px] h-[4400px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>

                <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
                    {/* Over-title with L-line decoration */}
                    {/* Over-title with L-line decoration */}
                    <div className="self-center md:self-start mb-8 md:mb-12 relative pl-0 md:pl-20 pt-2 flex flex-col md:flex-row items-center md:items-baseline gap-4">
                        {/* L-shaped vector line using pure CSS borders */}
                        <div className="hidden md:block absolute left-0 bottom-1 w-16 h-[500px] border-l border-b border-white opacity-80" />

                        <div className="md:absolute md:left-20 md:bottom-[-10px] flex items-baseline gap-3 whitespace-nowrap">
                            <span
                                className="text-white text-[32px] md:text-[48px]"
                                style={{
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 400,
                                    lineHeight: '100%',
                                    letterSpacing: '2%'
                                }}
                            >
                                01.
                            </span>
                            <span
                                className="text-white text-opacity-90"
                                style={{
                                    fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                                    fontWeight: 510,
                                    fontSize: '16px',
                                    lineHeight: '100%',
                                    letterSpacing: '2%',
                                    textTransform: 'uppercase'
                                }}
                            >
                                WHO I AM
                            </span>
                        </div>
                    </div>

                    {/* Main Heading */}
                    <h2
                        className="text-white self-center md:self-start pl-0 md:pl-20 text-[42px] md:text-[72px] leading-[1.1] md:leading-[78px] text-center md:text-left"
                        style={{
                            fontFamily: "'Instrument Serif', serif",
                            fontWeight: 400,
                            fontStyle: 'normal',
                            letterSpacing: '0%',
                            width: '100%',
                            maxWidth: '900px',
                            opacity: 1
                        }}
                    >
                        Led Engineering Teams,<br />
                        served as CIO, Founded<br />
                        Strategic Advisory Firm.
                    </h2>
                </div>
            </section >

            {/* SECTION 2B: Timeline */}
            <section className="w-full bg-white overflow-hidden pt-10 md:pt-[200px] pb-10 md:pb-[150px]" id="timeline" aria-label="Timeline">
                <div className="w-full overflow-hidden">
                    <img
                        src="/group9.png"
                        alt="Timeline"
                        className="block h-auto max-w-none w-full md:w-[calc(120%-150px)] md:-translate-x-[5%]"
                        loading="lazy"
                    />
                </div>
            </section>

            {/* SECTION 3: Technical Environment (Reference-Matched Layout) */}
            <section
                className="w-full relative px-5 md:px-16 lg:px-24 py-10 md:py-28"
                style={{ backgroundColor: '#FAF9F6' }}
                aria-label="Technical Environment"
            >
                <div className="w-full">
                    <div className="relative min-h-[620px] md:min-h-[720px]">
                        {/* Headline + left/right hairlines */}
                        <div className="relative z-10 flex flex-col md:flex-row items-start">
                            {/* Left hairline: starts at left edge, shorter length */}
                            <div className="hidden md:block mt-[108px] -ml-8 md:-ml-16 lg:-ml-24 mr-[50px] w-[200px] md:w-[240px] lg:w-[280px]">
                                <div id="tech-hairline-left" className="h-px w-full" style={{ backgroundColor: '#D1D1D1' }} />
                            </div>

                            <div className="inline-block w-full md:w-fit max-w-[860px] md:-ml-[30px] pr-2 mb-10 md:mb-0" id="tech-headline">
                                <h3
                                    className="font-serif text-black tracking-tight text-[42px] md:text-[72px] leading-[1.1] md:leading-[1.05] text-center md:text-left"
                                >
                                    Technical Engineering
                                    <br />
                                    Degree + MBA{' '}
                                    <span style={{ color: '#D1D1D1', fontWeight: 300 }}>with</span>
                                    <br />
                                    Healthcare IT Specialization.
                                </h3>
                            </div>

                            {/* Right hairline: starts at right edge, stops before heading */}
                            <div className="hidden md:block flex-1 mt-[108px] ml-0 -mr-8 md:-mr-16 lg:-mr-24">
                                <div id="tech-hairline" className="h-px w-full" style={{ backgroundColor: '#D1D1D1' }} />
                            </div>
                        </div>

                        {/* Bottom stepped dashed bracket + text */}
                        <div className="relative md:absolute left-0 right-0 bottom-0 mt-8 md:mt-0">
                            {/* Mobile Simple Stack */}
                            <div className="flex flex-col gap-4 md:hidden items-center text-center">
                                <div className="text-[22px] leading-tight">
                                    <span style={{ color: '#D1D1D1' }}>/</span>{' '}
                                    <span style={{ color: '#007AFF' }}>Engineering background</span>{' '}
                                    <span style={{ color: '#D1D1D1' }}>with</span>
                                    <br />
                                    <span style={{ color: '#007AFF' }}>MBA-level business leadership.</span>
                                </div>
                                <div className="text-[22px] leading-tight">
                                    <span style={{ color: '#D1D1D1' }}>/</span>{' '}
                                    <span style={{ color: '#007AFF' }}>Focused expertise</span>{' '}
                                    <span style={{ color: '#D1D1D1' }}>in</span>{' '}
                                    <span style={{ color: '#007AFF' }}>IT strategy, culture</span>
                                    <br />
                                    <span style={{ color: '#007AFF' }}>change, security,</span>{' '}
                                    <span style={{ color: '#D1D1D1' }}>and</span>{' '}
                                    <span style={{ color: '#007AFF' }}>compliance.</span>
                                </div>
                            </div>

                            {/* Desktop Bracket Layout */}
                            <div className="relative h-[280px] md:h-[320px] hidden md:block">
                                {/* Dashed "step/L" bracket */}
                                <div className="absolute inset-0 pointer-events-none opacity-60" aria-hidden="true">
                                    <div
                                        className="absolute left-0 bottom-0 border-b border-dashed"
                                        style={{ width: '54%', borderColor: '#007AFF', borderBottomWidth: '1px' }}
                                    />
                                    <div
                                        className="absolute bottom-0 border-l border-dashed"
                                        style={{ left: '54%', height: '210px', borderColor: '#007AFF', borderLeftWidth: '1px' }}
                                    />
                                    <div
                                        className="absolute border-t border-dashed"
                                        style={{ left: '54%', top: '105px', right: 0, borderColor: '#007AFF', borderTopWidth: '1px' }}
                                    />
                                </div>

                                {/* Left text block */}
                                <div
                                    className="absolute"
                                    style={{ left: '0%', bottom: '42px', width: '54%' }}
                                >
                                    <div className="pl-6 md:pl-10 pr-6 md:pr-10 text-[22px] md:text-[26px] leading-tight">
                                        <span style={{ color: '#D1D1D1' }}>/</span>{' '}
                                        <span style={{ color: '#007AFF' }}>Engineering background</span>{' '}
                                        <span style={{ color: '#D1D1D1' }}>with</span>
                                        <br />
                                        <span style={{ color: '#007AFF' }}>MBA-level business leadership.</span>
                                    </div>
                                </div>

                                {/* Right text block (slightly higher) */}
                                <div
                                    className="absolute"
                                    style={{ left: '54%', top: '126px', right: 0 }}
                                >
                                    <div className="pl-6 md:pl-10 pr-6 md:pr-10 text-[22px] md:text-[26px] leading-tight">
                                        <span style={{ color: '#D1D1D1' }}>/</span>{' '}
                                        <span style={{ color: '#007AFF' }}>Focused expertise</span>{' '}
                                        <span style={{ color: '#D1D1D1' }}>in</span>{' '}
                                        <span style={{ color: '#007AFF' }}>IT strategy, culture</span>
                                        <br />
                                        <span style={{ color: '#007AFF' }}>change, security,</span>{' '}
                                        <span style={{ color: '#D1D1D1' }}>and</span>{' '}
                                        <span style={{ color: '#007AFF' }}>compliance.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 4: Expertise (THE RESULTS - reference matched) */}
            <section
                className="min-h-screen w-full relative z-30 px-5 md:px-16 lg:px-24 pt-10 md:pt-24 pb-10 md:pb-[210px]"
                aria-label="Expertise"
                style={{
                    background:
                        'radial-gradient(900px 520px at 20% 15%, rgba(0,123,255,0.10) 0%, rgba(0,123,255,0.00) 58%),\n' +
                        'radial-gradient(900px 520px at 80% 55%, rgba(0,123,255,0.10) 0%, rgba(0,123,255,0.00) 60%),\n' +
                        'linear-gradient(180deg, #FFFFFF 0%, #F2F8FF 100%)'
                }}
            >
                {/* Soft mesh accents (top/bottom) */}
                <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1200px] h-[280px] blur-2xl opacity-40 pointer-events-none"
                    style={{
                        background:
                            'radial-gradient(closest-side, rgba(0,123,255,0.35), rgba(0,123,255,0.00) 70%)'
                    }}
                    aria-hidden="true"
                />
                <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[1200px] h-[320px] blur-2xl opacity-30 pointer-events-none"
                    style={{
                        background:
                            'radial-gradient(closest-side, rgba(0,123,255,0.28), rgba(0,123,255,0.00) 72%)'
                    }}
                    aria-hidden="true"
                />

                <div className="w-full max-w-6xl mx-auto relative">
                    {/* Dashed rule + label (left-positioned) */}
                    <div className="flex items-center gap-6 justify-center md:justify-start">
                        <div className="hidden md:block w-28 border-t border-dashed" style={{ borderColor: 'rgba(0,0,0,0.18)' }} />
                        <div className="text-[11px] uppercase tracking-[0.35em] text-gray-600">THE RESULTS</div>
                        <div className="flex-1 border-t border-dashed" style={{ borderColor: 'rgba(0,0,0,0.18)' }} />
                    </div>

                    {/* Heading + subtext (reference-positioned subtext on desktop) */}
                    <div className="mt-12 md:mt-16">
                        <div className="max-w-4xl">
                            <h3 className="font-serif text-gray-900 leading-[1.05] tracking-tight text-[42px] md:text-6xl text-center md:text-left">
                                Leading high-impact IT
                                <br />
                                turnarounds with measurable
                                <br />
                                business outcomes.
                            </h3>
                        </div>

                        <p
                            className="mt-8 text-gray-500 md:mt-0 md:absolute md:top-[339px] md:left-[428px] md:w-[590px] md:h-[116px] font-normal text-[20px] md:text-[24px] leading-[1.3] md:leading-[100%] tracking-normal opacity-100 text-center md:text-left"
                            style={{
                                fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                            }}
                        >
                            Strengthened cybersecurity maturity, recovered significant vendor overpayments, stabilized critical
                            services immediately, and restored confidence in struggling IT environments.
                        </p>
                    </div>

                    {/* Staircase infographic */}
                    <div className="mt-14 md:mt-[144px]">
                        {/* Mobile: stacked */}
                        <div className="grid grid-cols-1 gap-6 md:hidden">
                            <div className="bg-white rounded-md border p-6 shadow-sm text-center" style={{ borderColor: 'rgba(0,123,255,0.35)' }}>
                                <div className="font-serif italic text-5xl" style={{ color: '#007BFF' }}>$600K+</div>
                                <div className="mt-2 font-sans text-sm font-semibold text-gray-900">Recovered</div>
                                <div className="mt-4 text-[10px] tracking-[0.14em] uppercase text-gray-500">Vendor payment identification & cost optimization.</div>
                            </div>
                            <div className="bg-white rounded-md border p-6 shadow-sm text-center" style={{ borderColor: 'rgba(0,123,255,0.35)' }}>
                                <div className="font-serif italic text-5xl" style={{ color: '#007BFF' }}>60 → 90+</div>
                                <div className="mt-2 font-sans text-sm font-semibold text-gray-900">Security Score</div>
                                <div className="mt-4 text-[10px] tracking-[0.14em] uppercase text-gray-500">Microsoft security posture transformation.</div>
                            </div>
                            <div className="bg-white rounded-md border p-6 shadow-sm text-center" style={{ borderColor: 'rgba(0,123,255,0.35)' }}>
                                <div className="font-serif italic text-5xl" style={{ color: '#007BFF' }}>0</div>
                                <div className="mt-2 font-sans text-sm font-semibold text-gray-900">Day 1 Issues</div>
                                <div className="mt-4 text-[10px] tracking-[0.14em] uppercase text-gray-500">Operational stability delivered.</div>
                            </div>
                        </div>

                        {/* Desktop: Exact Staircase + Connector */}
                        <div className="hidden md:block relative h-[850px] w-full max-w-[1100px] mx-auto">
                            <svg className="absolute inset-0 w-full h-[1600px] pointer-events-none overflow-visible" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="
                                        M -100,110 L 100,110 
                                        M 350,110 L 380,110 Q 400,110 400,130 L 400,310 Q 400,330 420,330 L 440,330
                                        M 690,330 L 720,330 Q 740,330 740,350 L 740,530 Q 740,550 760,550 L 780,550
                                        M 1030,550 L 1100,550 L 1100,1210 L 785,1210
                                    "
                                    fill="none"
                                    stroke="#8FB6FF"
                                    strokeWidth="1.5"
                                />
                            </svg>

                            {/* Card 1 */}
                            <div className="absolute top-0 left-[100px] w-[250px] h-[220px] bg-white rounded-xl border border-blue-200 shadow-[0_4px_20px_rgba(0,0,0,0.05)] z-10 flex flex-col items-center justify-center text-center px-6">
                                <div className="font-serif italic text-5xl text-blue-500 mb-2">$600K+</div>
                                <div className="font-sans text-sm font-bold text-gray-900 mb-3">Recovered</div>
                                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-medium leading-relaxed">
                                    Vendor payment<br />identification & cost<br />optimization.
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="absolute top-[220px] left-[440px] w-[250px] h-[220px] bg-white rounded-xl border border-blue-200 shadow-[0_4px_20px_rgba(0,0,0,0.05)] z-10 flex flex-col items-center justify-center text-center px-6">
                                <div className="font-serif italic text-5xl text-blue-500 mb-2">60 → 90+</div>
                                <div className="font-sans text-sm font-bold text-gray-900 mb-3">Security Score</div>
                                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-medium leading-relaxed">
                                    Microsoft security<br />posture<br />transformation.
                                </div>
                            </div>

                            {/* Card 3 */}
                            <div className="absolute top-[440px] left-[780px] w-[250px] h-[220px] bg-white rounded-xl border border-blue-200 shadow-[0_4px_20px_rgba(0,0,0,0.05)] z-10 flex flex-col items-center justify-center text-center px-6">
                                <div className="font-serif italic text-5xl text-blue-500 mb-2">0</div>
                                <div className="font-sans text-sm font-bold text-gray-900 mb-3">Day-1 Issues</div>
                                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-medium leading-relaxed">
                                    Operational stability<br />delivered.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5: Why I Started Wendigo Advisors */}
            <section className="min-h-screen w-full bg-white relative px-5 md:px-16 lg:px-24 py-10 md:py-20 flex items-center overflow-hidden z-20">
                <div className="w-full max-w-7xl mx-auto z-10 relative">
                    <div className="flex flex-col md:flex-row gap-10 md:gap-24 items-center">
                        {/* Left: Cropped Circle + Ripples */}
                        <div className="md:w-1/2 relative h-[300px] md:h-[600px] flex items-center justify-center md:justify-start z-20">
                            {/* Connector Line to Next Section */}
                            <svg className="hidden md:block absolute top-1/2 left-0 w-full h-[1500px] overflow-visible pointer-events-none z-30" style={{ left: '100px' }}>
                                <path
                                    d="M 0,60 V 510 L 230,510"
                                    fill="none"
                                    stroke="#374151"
                                    strokeWidth="1"
                                />
                            </svg>

                            {/* Main Cropped Circle (Border Only) - Desktop Only */}
                            <div className="hidden md:block absolute left-[-530px] w-[1260px] h-[1260px] rounded-full border border-blue-50/50 opacity-60"></div>

                            {/* Precisely Positioned Inner Circle - Desktop Only */}
                            <div
                                className="hidden md:block absolute rounded-full border border-blue-200/40"
                                style={{
                                    width: '639px',
                                    height: '639px',
                                    top: '-19px',
                                    left: '-220px',
                                    borderWidth: '1px',
                                    background: 'radial-gradient(50% 50% at 50% 50%, rgba(0, 128, 255, 0) 0%, rgba(0, 128, 255, 0.2) 100%)',
                                    opacity: 1,
                                    transform: 'rotate(0deg)'
                                }}
                            ></div>

                            {/* Concentric Wireframe Circles (Ripples) - Mobile Simplified */}
                            <div className="md:absolute md:left-[-530px] md:w-[1260px] md:h-[1260px] flex items-center justify-center">
                                <div className="hidden md:block absolute w-[80%] h-[80%] rounded-full border border-blue-100/40"></div>
                                <div className="absolute w-[200px] h-[200px] md:w-[60%] md:h-[60%] rounded-full border border-blue-200/40"></div>
                                <div className="absolute w-[140px] h-[140px] md:w-[40%] md:h-[40%] rounded-full border border-blue-300/30"></div>

                                {/* Plant Icon */}
                                <div className="relative z-10">
                                    <img
                                        src="/Plant.png"
                                        alt="Growth"
                                        className="w-16 h-16 md:w-20 md:h-20 object-contain opacity-90"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right: Text Content */}
                        <div className="md:w-1/2 pt-0 pl-0 md:pl-6 flex flex-col justify-center items-center md:items-start">
                            {/* PRESERVED GAP MARKER for SVG alignment */}
                            <div className="flex items-center gap-4 mb-4 md:mb-8">
                                <span className="text-5xl md:text-5xl font-serif text-gray-900 leading-none">02.</span>
                                <span className="text-xs uppercase tracking-[0.2em] text-gray-900 font-bold mt-2">THE GAP</span>
                            </div>

                            {/* Content Block - Left Aligned */}
                            <div>
                                {/* Headline - Pitch Black Serif */}
                                <h3 className="text-[40px] md:text-6xl font-serif text-[#000000] leading-[1.1] mb-6 md:mb-8 text-center md:text-left">
                                    Why I Started Wendigo<br />
                                    Advisors.
                                </h3>

                                {/* Body - Medium Gray Sans-Serif */}
                                <div className="space-y-6 text-[#707070] text-lg leading-relaxed font-sans max-w-lg text-center md:text-left">
                                    <p>
                                        Mid-market healthcare organizations face the same IT challenges as large enterprises, security risks, compliance pressure, legacy systems, cultural friction.
                                    </p>
                                    <p>
                                        But can't afford a $250K+ full-time CIO.
                                    </p>
                                    <p>
                                        I founded Wendigo Advisors to fill that gap: CIO-level strategic leadership without the full-time commitment.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 6: The Approach */}
            <section className="min-h-screen w-full bg-white relative px-5 md:px-16 lg:px-24 py-10 md:py-20 flex items-center overflow-hidden">
                <div className="w-full max-w-7xl mx-auto relative z-10">
                    {/* Header */}
                    <div className="mb-8 md:mb-24 md:ml-[350px] flex flex-col items-center md:items-start text-center md:text-left">
                        <div className="flex items-center gap-4 mb-4 md:mb-8">
                            <span className="text-5xl font-serif text-gray-900 leading-none">03.</span>
                            <span className="text-xs uppercase tracking-[0.2em] text-gray-900 font-bold mt-2">THE APPROACH</span>
                        </div>
                        <h3 className="text-[40px] md:text-6xl font-serif text-gray-900 leading-[1.1]">
                            What Sets My IT Advisory<br />
                            Approach Apart.
                        </h3>
                    </div>

                    {/* Central Line Content */}
                    <div className="relative">
                        {/* Central Vertical Line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2 hidden md:block"></div>

                        {/* Item 1: Culture First (Right) */}
                        <div className="flex flex-col md:flex-row justify-end mb-16 md:mb-24 relative">
                            <div className="md:w-1/2 md:pl-16 relative flex flex-col items-center md:items-start text-center md:text-left">
                                {/* Connector */}
                                <div className="hidden md:block absolute top-7 left-0 w-16 h-px bg-gray-300"></div>
                                <div>
                                    <h4 className="text-4xl md:text-4xl font-serif italic text-gray-900 mb-4">Culture First</h4>
                                    <p className="text-gray-500 text-lg leading-relaxed font-sans max-w-sm">
                                        Technology transformation fails without organizational buy-in. I start with people, not systems.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Item 2: Clarity Over Jargon (Left) */}
                        <div className="flex flex-col md:flex-row justify-start mb-16 md:mb-24 relative">
                            <div className="md:w-1/2 md:pr-16 md:text-right relative">
                                {/* Connector */}
                                <div className="hidden md:block absolute top-7 right-0 w-16 h-px bg-gray-300"></div>
                                <div className="flex flex-col items-center md:items-end text-center md:text-right">
                                    <h4 className="text-4xl md:text-4xl font-serif italic text-gray-900 mb-4">Clarity Over Jargon</h4>
                                    <p className="text-gray-500 text-lg leading-relaxed font-sans max-w-sm">
                                        CEOs need clear answers, not technical reports—I translate complexity into confident decisions.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Item 3: Measurable Results (Right) */}
                        <div className="flex flex-col md:flex-row justify-end relative">
                            <div className="md:w-1/2 md:pl-16 relative flex flex-col items-center md:items-start text-center md:text-left">
                                {/* Connector */}
                                <div className="hidden md:block absolute top-7 left-0 w-16 h-px bg-gray-300"></div>
                                <div>
                                    <h4 className="text-4xl md:text-4xl font-serif italic text-gray-900 mb-4">Measurable Results</h4>
                                    <p className="text-gray-500 text-lg leading-relaxed font-sans max-w-sm">
                                        Consulting should deliver improvements you can measure—security scores, cost savings, operational stability.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div >
    );
};

export default AboutPage;
