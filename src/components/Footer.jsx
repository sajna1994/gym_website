import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, MessageCircle, Camera } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-12 pb-8 md:pt-16">
      {/* Adjusted padding for mobile */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Changed gap from 12 to 10 on mobile, 12 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12 mb-10 md:mb-12">
          
          {/* Brand & Socials */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl md:text-3xl font-black tracking-wider text-white uppercase inline-block">
              MYO <span className="text-orange-500">Fitness</span>
            </Link>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed pr-4 md:pr-0">
              Malappuram's premier fitness destination. Push your limits and transform your body with our expert trainers and state-of-the-art equipment.
            </p>
            <div className="flex space-x-3 md:space-x-4 mt-6">
              {/* Google Maps */}
              <a 
                href="https://maps.google.com/?q=MYO+FITNESS+STUDIO+Kavungal+Malappuram" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors bg-white/5 p-2.5 rounded-full hover:bg-white/10" 
                aria-label="Google Maps"
              >
                <Globe size={18} className="md:w-5 md:h-5" />
              </a>
              {/* Instagram */}
              <a 
                href="https://www.instagram.com/myofitnessstudio/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors bg-white/5 p-2.5 rounded-full hover:bg-white/10" 
                aria-label="Instagram"
              >
                <Camera size={18} className="md:w-5 md:h-5" />
              </a>
              {/* WhatsApp */}
              <a 
                href="https://wa.me/919495103460" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors bg-white/5 p-2.5 rounded-full hover:bg-white/10" 
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} className="md:w-5 md:h-5" />
              </a>
              {/* Email */}
              <a 
                href="mailto:contact@myofitness.com" 
                className="text-gray-400 hover:text-orange-500 transition-colors bg-white/5 p-2.5 rounded-full hover:bg-white/10" 
                aria-label="Email"
              >
                <Mail size={18} className="md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-base md:text-lg font-bold mb-4 md:mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5 md:space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-orange-500 text-sm transition-colors inline-block hover:translate-x-1 duration-300">About Us</Link></li>
              <li><Link to="/classes" className="text-gray-400 hover:text-orange-500 text-sm transition-colors inline-block hover:translate-x-1 duration-300">Our Classes</Link></li>
              <li><Link to="/trainers" className="text-gray-400 hover:text-orange-500 text-sm transition-colors inline-block hover:translate-x-1 duration-300">Expert Trainers</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-orange-500 text-sm transition-colors inline-block hover:translate-x-1 duration-300">Membership & Contact</Link></li>
            </ul>
          </div>

          {/* Real Contact Info */}
          <div>
            <h3 className="text-white text-base md:text-lg font-bold mb-4 md:mb-6 uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4 md:space-y-4">
              <li className="flex items-start gap-3 group">
                <MapPin className="text-orange-500 shrink-0 group-hover:scale-110 transition-transform mt-0.5" size={18} />
                <span className="text-gray-400 text-sm leading-relaxed">
                  MYO Fitness Studio,<br/>
                  Kavungal, Up Hill,<br/>
                  Malappuram, Kerala 676505
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone className="text-orange-500 shrink-0 group-hover:scale-110 transition-transform" size={18} />
                <a href="tel:09495103460" className="text-gray-400 text-sm hover:text-white transition-colors">
                  094951 03460
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="text-orange-500 shrink-0 group-hover:scale-110 transition-transform" size={18} />
                <a href="mailto:join@myofitness.com" className="text-gray-400 text-sm hover:text-white transition-colors break-all">
                  join@myofitness.com
                </a>
              </li>
            </ul>
          </div>

          {/* Real Opening Hours */}
          <div>
            <h3 className="text-white text-base md:text-lg font-bold mb-4 md:mb-6 uppercase tracking-wider">Opening Hours</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Mon - Sat</span>
                <span className="text-white font-semibold">6:00 AM - 9:30 PM</span>
              </li>
              <li className="flex justify-between pt-1">
                <span>Sunday</span>
                <span className="text-orange-500 font-semibold uppercase tracking-wider">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar - Center aligned on mobile, row on desktop */}
        <div className="border-t border-white/10 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs md:text-sm">
          <p className="text-center md:text-left">&copy; {new Date().getFullYear()} MYO Fitness Studio. All rights reserved.</p>
          <div className="flex gap-4 md:gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}