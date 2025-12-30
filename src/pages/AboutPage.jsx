import React from 'react';

// Puzzle SVG Component
const PuzzleSVG = ({ className }) => (
    <svg viewBox="0 0 100 100" className={`absolute pointer-events-none ${className}`} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1">
        <path d="M30,0 H70 C70,10 80,10 80,0 H100 V30 C90,30 90,40 100,40 V70 C90,70 90,80 100,80 V100 H70 C70,90 60,90 60,100 H30 C30,90 20,90 20,100 H0 V70 C10,70 10,60 0,60 V30 C10,30 10,20 0,20 V0 H30" />
    </svg>
);

const AboutPage = () => {
    return (
        <div className="w-full bg-white">
            {/* SECTION 1: Hero Section */}
            <section className="h-screen w-full bg-[#0B2B5C] relative overflow-hidden flex items-center justify-center px-8 md:px-16 lg:px-24">
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(ellipse 100% 60% at 50% 0%, #2563EB 0%, #1E3A8A 40%, #0B2B5C 100%)',
                    }}
                />

                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <PuzzleSVG className="w-[280px] h-[280px] top-[15%] left-[8%]" />
                    <PuzzleSVG className="w-[200px] h-[200px] top-[45%] left-[5%]" />
                    <PuzzleSVG className="w-[320px] h-[320px] top-[10%] right-[15%]" />
                    <PuzzleSVG className="w-[240px] h-[240px] top-[50%] right-[25%]" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-12 md:gap-16">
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
                                className="text-white"
                                style={{
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 400,
                                    fontSize: '64px',
                                    lineHeight: '74px',
                                    letterSpacing: '0%',
                                    verticalAlign: 'middle',
                                    textAlign: 'center'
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
            <section className="relative w-full overflow-hidden px-8 md:px-16 lg:px-24 pt-64 pb-128 flex flex-col justify-center items-center"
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
                    <div className="self-start mb-12 relative pl-20 pt-2 flex items-baseline gap-4">
                        {/* L-shaped vector line using pure CSS borders */}
                        <div className="absolute left-0 bottom-1 w-16 h-[500px] border-l border-b border-white opacity-80" />

                        <div className="absolute left-20 bottom-[-10px] flex items-baseline gap-3 whitespace-nowrap">
                            <span
                                className="text-white"
                                style={{
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 400,
                                    fontSize: '48px',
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
                        className="text-white self-start pl-20"
                        style={{
                            fontFamily: "'Instrument Serif', serif",
                            fontWeight: 400,
                            fontStyle: 'normal',
                            fontSize: '72px',
                            lineHeight: '78px',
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

                {/* Timeline/Journey Visualization */}
                <div className="relative w-full max-w-6xl mx-auto mt-20 mb-12" style={{ transform: 'translate(0px, 500px)' }}>
                    <svg className="w-full h-64" viewBox="0 0 1200 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                        {/* Horizontal baseline */}
                        <line x1="0" y1="150" x2="1200" y2="150" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

                        {/* Wave lines connecting milestones */}
                        <path d="M 0 150 Q 150 100, 300 150" stroke="#60A5FA" strokeWidth="2" fill="none" />
                        <path d="M 0 150 Q 150 200, 300 150" stroke="#93C5FD" strokeWidth="1.5" fill="none" strokeDasharray="5,5" />

                        <path d="M 300 150 Q 450 120, 600 150" stroke="#60A5FA" strokeWidth="2" fill="none" />
                        <path d="M 300 150 Q 450 180, 600 150" stroke="#93C5FD" strokeWidth="1.5" fill="none" strokeDasharray="5,5" />

                        <path d="M 600 150 Q 750 100, 900 150" stroke="#60A5FA" strokeWidth="2" fill="none" />
                        <path d="M 600 150 Q 750 200, 900 150" stroke="#93C5FD" strokeWidth="1.5" fill="none" strokeDasharray="5,5" />

                        <path d="M 900 150 Q 1050 120, 1200 150" stroke="#60A5FA" strokeWidth="2" fill="none" />
                        <path d="M 900 150 Q 1050 180, 1200 150" stroke="#93C5FD" strokeWidth="1.5" fill="none" strokeDasharray="5,5" />

                        {/* Milestone points */}
                        <circle cx="0" cy="150" r="6" fill="#60A5FA" />
                        <circle cx="300" cy="150" r="6" fill="#60A5FA" />
                        <circle cx="600" cy="150" r="6" fill="#60A5FA" />
                        <circle cx="900" cy="150" r="6" fill="#60A5FA" />

                        {/* Vertical lines from points */}
                        <line x1="0" y1="150" x2="0" y2="50" stroke="rgba(96,165,250,0.5)" strokeWidth="1.5" />
                        <line x1="300" y1="150" x2="300" y2="220" stroke="rgba(96,165,250,0.5)" strokeWidth="1.5" />
                        <line x1="600" y1="150" x2="600" y2="50" stroke="rgba(96,165,250,0.5)" strokeWidth="1.5" />
                        <line x1="900" y1="150" x2="900" y2="220" stroke="rgba(96,165,250,0.5)" strokeWidth="1.5" />
                    </svg>

                    {/* Milestone text labels */}
                    <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                        <div className="relative w-full h-full">
                            {/* First milestone - top left */}
                            <div className="absolute left-[2%] top-0 text-center" style={{ transform: 'translateX(-50%)' }}>
                                <p className="text-sm md:text-base text-blue-300 font-serif italic leading-tight max-w-[200px]">
                                    Led engineering division at healthcare<br />
                                    software vendors (OCSI, TriZetto).
                                </p>
                            </div>

                            {/* Second milestone - bottom */}
                            <div className="absolute left-[25%] bottom-0 text-center" style={{ transform: 'translateX(-50%)' }}>
                                <p className="text-sm md:text-base text-blue-300 font-serif italic leading-tight max-w-[200px]">
                                    Served as Interim/Full-time CIO<br />
                                    for multiple healthcare<br />
                                    organizations.
                                </p>
                            </div>

                            {/* Third milestone - top */}
                            <div className="absolute left-[50%] top-0 text-center" style={{ transform: 'translateX(-50%)' }}>
                                <p className="text-sm md:text-base text-blue-300 font-serif italic leading-tight max-w-[200px]">
                                    Helped a consulting<br />
                                    firm grow revenue by<br />
                                    40%.
                                </p>
                            </div>

                            {/* Fourth milestone - bottom */}
                            <div className="absolute left-[75%] bottom-0 text-center" style={{ transform: 'translateX(-50%)' }}>
                                <p className="text-sm md:text-base text-blue-300 font-serif italic leading-tight max-w-[220px]">
                                    Founded Wendigo Advisors to<br />
                                    bring CIO-level expertise to mid-<br />
                                    market healthcare organizations.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>



            </section >

            {/* SECTION 3: Technical Environment */}
            < section className="min-h-screen w-full bg-white relative px-8 md:px-16 lg:px-24 py-20 flex items-center" >
                <div className="w-full max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-16 md:gap-24">
                        {/* Left Column */}
                        <div className="md:w-1/2 space-y-12">
                            <div>
                                <div className="flex items-center gap-4 mb-6">
                                    <span className="text-5xl font-serif text-gray-900">02.</span>
                                    <span className="text-xs uppercase tracking-[0.5em] text-gray-600 font-bold">Technical Environment</span>
                                </div>
                                <h3 className="text-4xl md:text-5xl font-serif text-gray-900 leading-tight mb-6">
                                    Technical Environment<br />
                                    Diverse: MBA,<br />
                                    Healthcare IT Specialization.
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Led multiple engineering teams across various industries, bringing deep technical expertise and strategic vision to every project.
                                </p>
                            </div>

                            <div className="bg-blue-50 p-8 rounded-lg">
                                <h4 className="text-2xl font-serif text-gray-900 mb-4">CIO at Multiple Organizations</h4>
                                <p className="text-gray-600 leading-relaxed">
                                    Served as Chief Information Officer at several healthcare organizations, driving digital transformation and operational excellence.
                                </p>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="md:w-1/2 space-y-12">
                            <div className="bg-blue-50 p-8 rounded-lg">
                                <h4 className="text-2xl font-serif text-gray-900 mb-4">Founded Strategic Advisory Firm</h4>
                                <p className="text-gray-600 leading-relaxed">
                                    Established Wendigo Advisors to provide CIO-level expertise to healthcare organizations without the full-time commitment.
                                </p>
                            </div>

                            <div>
                                <h4 className="text-2xl font-serif text-gray-900 mb-4">Healthcare IT Specialization</h4>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Deep expertise in healthcare technology, including:
                                </p>
                                <ul className="space-y-2 text-gray-600">
                                    <li>• Electronic Health Records (EHR)</li>
                                    <li>• Healthcare Analytics</li>
                                    <li>• Regulatory Compliance</li>
                                    <li>• Digital Health Solutions</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* SECTION 4: Leading High-Impact IT */}
            < section className="min-h-screen w-full bg-gray-50 relative px-8 md:px-16 lg:px-24 py-20 flex items-center" >
                <div className="w-full max-w-6xl mx-auto">
                    <div className="mb-16">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-5xl font-serif text-gray-900">03.</span>
                            <span className="text-xs uppercase tracking-[0.5em] text-gray-600 font-bold">Expertise</span>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-serif text-gray-900 leading-tight">
                            Leading high-impact IT<br />
                            improvement with measurable<br />
                            business outcomes.
                        </h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-lg shadow-sm">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <span className="text-blue-600 text-2xl font-bold">01</span>
                            </div>
                            <h4 className="text-2xl font-serif text-gray-900 mb-4">Strategic Planning</h4>
                            <p className="text-gray-600 leading-relaxed">
                                Develop comprehensive IT strategies aligned with business objectives and healthcare industry trends.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-sm">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <span className="text-blue-600 text-2xl font-bold">02</span>
                            </div>
                            <h4 className="text-2xl font-serif text-gray-900 mb-4">Digital Transformation</h4>
                            <p className="text-gray-600 leading-relaxed">
                                Guide organizations through complex technology transitions with minimal disruption and maximum value.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-sm">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <span className="text-blue-600 text-2xl font-bold">03</span>
                            </div>
                            <h4 className="text-2xl font-serif text-gray-900 mb-4">Team Leadership</h4>
                            <p className="text-gray-600 leading-relaxed">
                                Build and mentor high-performing IT teams that deliver exceptional results.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-sm">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <span className="text-blue-600 text-2xl font-bold">04</span>
                            </div>
                            <h4 className="text-2xl font-serif text-gray-900 mb-4">Vendor Management</h4>
                            <p className="text-gray-600 leading-relaxed">
                                Optimize technology partnerships and contracts to maximize ROI and minimize risk.
                            </p>
                        </div>
                    </div>
                </div>
            </section >

            {/* SECTION 5: Why I Started Wendigo Advisors */}
            < section className="min-h-screen w-full bg-white relative px-8 md:px-16 lg:px-24 py-20 flex items-center" >
                <div className="w-full max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="md:w-1/2">
                            <div className="w-64 h-64 bg-blue-100 rounded-full flex items-center justify-center">
                                <div className="w-48 h-48 bg-blue-200 rounded-full flex items-center justify-center">
                                    <span className="text-6xl font-serif text-blue-600">W</span>
                                </div>
                            </div>
                        </div>

                        <div className="md:w-1/2">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-5xl font-serif text-gray-900">04.</span>
                                <span className="text-xs uppercase tracking-[0.5em] text-gray-600 font-bold">Mission</span>
                            </div>
                            <h3 className="text-4xl md:text-5xl font-serif text-gray-900 leading-tight mb-6">
                                Why I Started Wendigo<br />
                                Advisors.
                            </h3>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                After years of leading IT organizations, I recognized a critical gap in the healthcare industry: many organizations need CIO-level expertise but can't justify or afford a full-time executive.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Healthcare providers face increasingly complex technology decisions that directly impact patient care, operational efficiency, and financial performance. Yet they often lack the strategic IT leadership needed to navigate these challenges.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Wendigo Advisors bridges this gap, providing fractional CIO services and strategic IT advisory to healthcare organizations when they need it most.
                            </p>
                        </div>
                    </div>
                </div>
            </section >

            {/* SECTION 6: What Sets My IT Advisory Approach Apart */}
            < section className="min-h-screen w-full bg-gray-900 text-white relative px-8 md:px-16 lg:px-24 py-20 flex items-center" >
                <div className="w-full max-w-6xl mx-auto">
                    <div className="mb-16">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-5xl font-serif text-white">05.</span>
                            <span className="text-xs uppercase tracking-[0.5em] text-gray-400 font-bold">Approach</span>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-8">
                            What Sets My IT Advisory<br />
                            Approach Apart.
                        </h3>
                    </div>

                    <div className="space-y-8">
                        <div className="border-l-4 border-blue-500 pl-8 py-4">
                            <h4 className="text-2xl font-serif text-white mb-3">Healthcare-First Mindset</h4>
                            <p className="text-gray-300 leading-relaxed">
                                Every recommendation is filtered through the lens of patient care and clinical outcomes, not just technical capabilities.
                            </p>
                        </div>

                        <div className="border-l-4 border-blue-500 pl-8 py-4">
                            <h4 className="text-2xl font-serif text-white mb-3">Practical, Not Theoretical</h4>
                            <p className="text-gray-300 leading-relaxed">
                                Solutions are based on real-world implementation experience, not textbook theory or vendor pitches.
                            </p>
                        </div>

                        <div className="border-l-4 border-blue-500 pl-8 py-4">
                            <h4 className="text-2xl font-serif text-white mb-3">Vendor-Neutral Guidance</h4>
                            <p className="text-gray-300 leading-relaxed">
                                No hidden agendas or commission-based recommendations—just honest advice in your best interest.
                            </p>
                        </div>

                        <div className="border-l-4 border-blue-500 pl-8 py-4">
                            <h4 className="text-2xl font-serif text-white mb-3">Flexible Engagement Models</h4>
                            <p className="text-gray-300 leading-relaxed">
                                From project-based consulting to fractional CIO services, we adapt to your needs and budget.
                            </p>
                        </div>
                    </div>
                </div>
            </section >
        </div >
    );
};

export default AboutPage;
