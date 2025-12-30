import React from 'react';
import { ArrowUpRight, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white px-6 py-10 pb-5 md:px-20 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Managed By Section */}
        <div className="mb-16">
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">Managed By</p>
          <h2 className="text-3xl md:text-4xl italic font-serif">Brian.W.Damiani</h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-gray-800 pb-10">

          {/* Left Side: Website Preview Card */}
          <div className="md:col-span-5 space-y-6">
            <div className="relative group rounded-2xl overflow-hidden border border-gray-800 aspect-video cursor-pointer">
              <img
                src="website.png"
                alt="Wendigo Advisors Preview"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Glassmorphism Overlay Button */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-xl shadow-2xl">
                  <span className="text-lg font-medium">Visit Site</span>
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-serif">Visit Wendigo Advisors.</h3>
          </div>

          {/* Right Side: Links Sections (Pushed to the far right corner) */}
          <div className="md:col-span-7 flex justify-end">
            <div className="grid grid-cols-2 gap-12 md:gap-24">
              
              {/* Services Section */}
              <div>
                <h4 className="text-gray-500 text-xs uppercase tracking-widest mb-6">Services</h4>
                <ul className="space-y-4 text-sm text-gray-300">
                  {[
                    { name: 'IT Health Check', url: 'https://wendigoadvisors.com/ITservices' },
                    { name: 'Healthcare IT Services', url: 'https://wendigoadvisors.com/healthcare' }
                  ].map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors whitespace-nowrap"
                      >
                        {item.name} <ArrowUpRight size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Links Section */}
              <div>
                <h4 className="text-gray-500 text-xs uppercase tracking-widest mb-6">Quick Links</h4>
                <ul className="space-y-4 text-sm text-gray-300">
                  {[
                    { name: 'Home', url: '/', newTab: false },
                    { name: 'About', url: '/about', newTab: false },
                    { name: 'Blog', url: '/blog', newTab: false },
                    { name: 'Pricing', url: 'https://wendigoadvisors.com/pricing', newTab: true },
                    { name: 'Resources', url: 'https://wendigoadvisors.com/resources', newTab: true },
                  ].map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.url}
                        target={link.newTab ? "_blank" : "_self"}
                        rel={link.newTab ? "noopener noreferrer" : ""}
                        className="hover:text-white cursor-pointer transition-colors block"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs order-2 md:order-1">
            © Copyright 2025, All Rights Reserved by Brian.W.Damiani
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 order-1 md:order-2">
            {[Linkedin].map((Icon, index) => (
              <a
                key={index}
                href="https://www.linkedin.com/company/wendigo-advisors/" // Added your actual link
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-gray-800 rounded-full cursor-pointer transition-colors hover:bg-white/5 hover:-translate-y-1 transform duration-300 flex items-center justify-center text-white"
              >
                <Icon size={16} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;