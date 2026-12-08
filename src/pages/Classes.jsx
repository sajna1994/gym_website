import React from 'react';
import { Clock, CalendarDays, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Classes() {
  const classes = [
    { title: "Strength & Conditioning", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop", time: "60 Mins", level: "All Levels" },
    { title: "HIIT & Cardio", img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=800&auto=format&fit=crop", time: "45 Mins", level: "Advanced" },
    { title: "Power Yoga", img: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=800&auto=format&fit=crop", time: "60 Mins", level: "Beginner" },
    { title: "CrossFit", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop", time: "90 Mins", level: "Advanced" },
    { title: "Bodybuilding Basics", img: "https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?q=80&w=800&auto=format&fit=crop", time: "60 Mins", level: "Beginner" },
    { title: "Spin & Sculpt", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop", time: "45 Mins", level: "All Levels" },
  ];

  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Our Classes</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Find the perfect workout for your goals. From high-intensity interval training to mindful yoga, we have something for everyone.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((cls, idx) => (
            <div key={idx} className="bg-[#111111] rounded-2xl overflow-hidden border border-gray-800 group hover:border-orange-500 transition-colors">
              <div className="relative h-64 overflow-hidden">
                <img src={cls.img} alt={cls.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent opacity-80"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                  <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">{cls.level}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{cls.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
                  <span className="flex items-center gap-1"><Clock size={16} className="text-orange-500"/> {cls.time}</span>
                  <span className="flex items-center gap-1"><CalendarDays size={16} className="text-orange-500"/> Mon, Wed, Fri</span>
                </div>
                <Link to="/contact" className="text-white font-bold uppercase tracking-wide flex items-center gap-2 group-hover:text-orange-500 transition-colors">
                  Book Class <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}