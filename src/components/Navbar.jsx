import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import useLocation
import { Menu, X, Linkedin } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation(); // Get current route location

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Service", path: "/#service" },
        { name: "Blog", path: "/blog" },
        { name: "Contact", path: "/#contact" }
    ];

    // Helper function to check if a link is active
    const isActive = (path) => {
        // For the home page exactly
        if (path === "/" && location.pathname === "/") return true;
        // For other routes (like /blog)
        if (path !== "/" && location.pathname.startsWith(path)) return true;
        return false;
    };



    return (
        <>
            {/* Top Fixed Navbar */}
            <nav className="fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[90%] md:w-full md:max-w-lg px-2 md:px-4">
                <div className="backdrop-blur-xl border border-white/30 rounded-full py-1.5 md:py-2 px-2 md:px-3 flex items-center justify-between shadow-2xl bg-[#FFFFFF26]">
                    <Link to="/" className="pl-2 md:pl-6 text-base sm:text-xl md:text-2xl font-serif italic tracking-tight text-[#000000]">
                        Brian.W.Damiani
                    </Link>

                    <button
                        onClick={() => setIsOpen(true)}
                        className="bg-[#0080FF] hover:bg-blue-700 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full flex items-center justify-center gap-1.5 md:gap-2 transition-all active:scale-95 shadow-lg font-semibold text-sm md:text-[20px]"
                    >
                        <span>Menu</span>
                        <Menu size={16} className="md:w-5 md:h-5" />
                    </button>
                </div>
            </nav>

            {/* Sidebar Overlay */}
            <div className={`fixed inset-0 z-[60] transition-all duration-500 ${isOpen ? 'visible' : 'invisible'}`}>

                <div
                    className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsOpen(false)}
                />

                {/* Right Side Drawer */}
                <div className={`absolute top-0 right-0 h-full w-full sm:w-[85%] md:w-[350px] bg-[#040D1A] border-l border-white/10 shadow-2xl transform transition-transform duration-500 ease-in-out p-6 md:p-10 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                    <div className="flex justify-between items-start">
                        <div className="flex flex-col">
                            <span className="text-2xl md:text-3xl font-serif italic text-white tracking-tight">Brian.W.Damiani</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white p-1 hover:bg-white/10 rounded-full transition-all">
                            <X size={24} className="md:w-[30px] md:h-[30px]" strokeWidth={1} />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex-1 flex flex-col justify-center items-end gap-6 md:gap-8 pr-2 md:pr-4">
                        {navLinks.map((link) => {
                            const active = isActive(link.path); // Check if link is active
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-3xl md:text-4xl font-semibold transition-all duration-300 hover:text-[#0080FF] text-right ${active
                                        ? "text-[#0080FF] border-b-2 border-dotted border-[#0080FF]"
                                        : "text-white"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Bottom Section */}
                    <div className="mt-auto flex flex-col items-center gap-4 md:gap-6">
                        <a
                            href="https://www.linkedin.com/company/wendigo-advisors/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-gray-700 rounded-lg text-white hover:border-[#0080FF] transition-all"
                        >
                            <Linkedin size={20} className="md:w-6 md:h-6" fill="currentColor" />
                        </a>
                        <p className="text-gray-500 text-[9px] tracking-[0.2em] uppercase text-center">
                            © 2025 All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div >
        </>
    );
};

export default Navbar;