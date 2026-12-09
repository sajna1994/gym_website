import React from 'react';
import { CheckCircle2, Star, ShieldCheck, HeartPulse } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-orange-500 font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-2">
            <div className="w-8 h-[2px] bg-orange-500"></div> Discover The Difference
          </h2>
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6">
            Our <span className="text-orange-500">Story</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            Malappuram's premier fitness destination, built on community, expert guidance, and premium facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          
          {/* Left Text Content */}
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase leading-tight tracking-tight">
              More Than Just A Gym. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">It's A Lifestyle.</span>
            </h2>
            
            <p className="text-gray-400 leading-relaxed mb-6 font-light text-lg">
              Located in the heart of <strong className="text-white">Kavungal, Up Hill, Malappuram</strong>, MYO Fitness Studio was born out of a simple idea: that fitness should be accessible, empowering, and transformative. 
            </p>
            
            <p className="text-gray-400 leading-relaxed mb-8 font-light text-lg">
              We are proud to hold a <strong className="text-white">4.9-star rating on Google</strong>. We believe that everyone has the potential to be their best self, and we provide the tools, the environment, and the support to make that happen. Whether you are stepping into a gym for the very first time or you're a seasoned athlete, our facility is designed for you.
            </p>

            {/* Real Features based on Reviews */}
            <div className="space-y-4 mb-10">
              {[
                'Dedicated & Private Floor for Ladies', 
                'Highly Qualified & Certified Trainers', 
                'State-of-the-art, Well-Maintained Equipment', 
                'Motivating & Friendly Community Vibe'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-orange-500/10 p-1 rounded-full">
                    <CheckCircle2 className="text-orange-500" size={20} />
                  </div>
                  <span className="text-gray-300 font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Google Rating Highlight */}
            <div className="inline-flex items-center gap-4 bg-[#111] px-6 py-4 rounded-2xl border border-white/10">
              <div className="flex text-yellow-500">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
              </div>
              <div className="border-l border-white/20 pl-4">
                <p className="text-white font-bold text-lg leading-none">4.9 / 5</p>
                <p className="text-gray-400 text-xs tracking-wider uppercase mt-1">52+ Google Reviews</p>
              </div>
            </div>
          </div>

          {/* Right Image Content */}
          <div className="relative">
            {/* Orange Decorative Box */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-700 translate-x-4 translate-y-4 rounded-3xl opacity-80"></div>
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop" 
              alt="MYO Fitness Studio Interior" 
              className="relative z-10 rounded-3xl w-full object-cover h-[600px] grayscale-[20%] hover:grayscale-0 transition-all duration-500"
            />
            {/* Floating Badge */}
            <div className="absolute bottom-8 -left-8 z-20 bg-black p-6 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-4 max-w-[280px]">
              <div className="bg-orange-500 p-3 rounded-xl text-white">
                <ShieldCheck size={28} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-wide">Certified Trainers</h4>
                <p className="text-gray-400 text-xs mt-1">Expert guidance for every level.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Real Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 bg-[#0a0a0a] p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden">
          {/* Subtle Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/5 blur-[100px] pointer-events-none rounded-full"></div>
          
          {[
            { num: "4.9★", label: "Google Rating", icon: Star },
            { num: "52+", label: "5-Star Reviews", icon: HeartPulse },
            { num: "2", label: "Separate Floors", icon: ShieldCheck },
            { num: "6AM", label: "Opens Daily", icon: CheckCircle2 }
          ].map((stat, i) => (
            <div key={i} className="text-center relative z-10 group">
              <div className="flex justify-center mb-4 text-orange-500/50 group-hover:text-orange-500 transition-colors group-hover:scale-110 duration-300">
                <stat.icon size={32} />
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-orange-500 transition-colors">{stat.num}</h3>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}