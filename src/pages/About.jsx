import React from 'react';
import { CheckCircle2, Star, ShieldCheck, HeartPulse, Users, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-orange-500 font-bold tracking-[0.2em] uppercase mb-3 md:mb-4 flex items-center justify-center gap-2 text-xs md:text-base">
            <div className="w-6 md:w-8 h-[2px] bg-orange-500"></div> Discover The Difference
          </h2>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4 md:mb-6">
            Our <span className="text-orange-500">Story</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto font-light text-sm md:text-base px-2">
            Malappuram's premier fitness destination, built on community, expert guidance, and premium facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 md:mb-24">
          
          {/* Left Text Content */}
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white mb-4 md:mb-6 uppercase leading-tight tracking-tight">
              More Than Just A Gym. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">It's A Lifestyle.</span>
            </h2>
            
            <p className="text-gray-400 leading-relaxed mb-4 md:mb-6 font-light text-base md:text-lg">
              Located in the heart of <strong className="text-white">Kavungal, Up Hill, Malappuram</strong>, MYO Fitness Studio was born out of a simple idea: that fitness should be accessible, empowering, and transformative. 
            </p>
            
            <p className="text-gray-400 leading-relaxed mb-6 md:mb-8 font-light text-base md:text-lg">
              We are proud to hold a <strong className="text-white">4.9-star rating on Google</strong>. We believe that everyone has the potential to be their best self, and we provide the tools, the environment, and the support to make that happen.
            </p>

            {/* Real Features based on Reviews */}
            <div className="space-y-3 md:space-y-4 mb-8 md:mb-10">
              {[
                'Dedicated & Private Floor for Ladies', 
                'Highly Qualified & Certified Trainers', 
                'State-of-the-art, Well-Maintained Equipment', 
                'Motivating & Friendly Community Vibe'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-orange-500/10 p-1 rounded-full shrink-0">
                    <CheckCircle2 className="text-orange-500 w-[18px] h-[18px] md:w-5 md:h-5" />
                  </div>
                  <span className="text-gray-300 font-medium text-sm md:text-base">{item}</span>
                </div>
              ))}
            </div>

            {/* Google Rating Highlight */}
            <div className="inline-flex flex-wrap items-center gap-3 md:gap-4 bg-[#111] px-4 md:px-6 py-3 md:py-4 rounded-2xl border border-white/10">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-4 h-4 md:w-5 md:h-5" />)}
              </div>
              <div className="border-l border-white/20 pl-3 md:pl-4">
                <p className="text-white font-bold text-base md:text-lg leading-none">4.9 / 5</p>
                <p className="text-gray-400 text-[10px] md:text-xs tracking-wider uppercase mt-1">52+ Google Reviews</p>
              </div>
            </div>
          </div>

          {/* Right Image Content */}
          <div className="relative mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-700 translate-x-2 translate-y-2 md:translate-x-4 md:translate-y-4 rounded-3xl opacity-80"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop" 
              alt="MYO Fitness Studio Interior" 
              className="relative z-10 rounded-3xl w-full object-cover h-[350px] sm:h-[450px] lg:h-[600px] grayscale-[20%] hover:grayscale-0 transition-all duration-500"
            />

            <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:-left-8 md:right-auto z-20 bg-black/90 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-3 md:gap-4 md:max-w-[280px]">
              <div className="bg-orange-500 p-2 md:p-3 rounded-xl text-white shrink-0">
                <ShieldCheck className="w-5 h-5 md:w-7 md:h-7" />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs md:text-sm uppercase tracking-wide">Certified Trainers</h4>
                <p className="text-gray-400 text-[10px] md:text-xs mt-0.5 md:mt-1">Expert guidance for every level.</p>
              </div>
            </div>
          </div>
        </div>

        {/* NEW SECTION: Community & Family */}
        <div className="mb-16 md:mb-24 bg-gradient-to-br from-[#111] to-[#0a0a0a] p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden">
          {/* Decorative background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[80px] rounded-full pointer-events-none"></div>

          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10">
            <div className="w-16 h-16 md:w-24 md:h-24 bg-orange-500/10 rounded-full flex items-center justify-center shrink-0 border border-orange-500/20">
              <Users className="text-orange-500 w-8 h-8 md:w-12 md:h-12" />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 uppercase tracking-wide">
                More Than Just a Gym, We're a Family
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base mb-4">
                At MYO Fitness Studio, we know that true transformation happens when you are happy, motivated, and surrounded by good people. That's why we regularly organize trips, kayaking adventures, and community outings for our members.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base font-medium text-white/80">
                These outings aren't just about fun—they're about building a support system. When you sweat together and adventure together, you push each other harder in the gym.
              </p>
            </div>
          </div>
        </div>

        {/* Real Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 bg-[#0a0a0a] p-6 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-96 h-[300px] md:h-96 bg-orange-500/5 blur-[80px] md:blur-[100px] pointer-events-none rounded-full"></div>
          
          {[
            { num: "4.9★", label: "Google Rating", icon: Star },
            { num: "52+", label: "5-Star Reviews", icon: HeartPulse },
            { num: "2", label: "Separate Floors", icon: ShieldCheck },
            { num: "6AM", label: "Opens Daily", icon: CheckCircle2 }
          ].map((stat, i) => (
            <div key={i} className="text-center relative z-10 group">
              <div className="flex justify-center mb-2 md:mb-4 text-orange-500/50 group-hover:text-orange-500 transition-colors group-hover:scale-110 duration-300">
                <stat.icon className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-3xl md:text-5xl font-black text-white mb-1 md:mb-2 group-hover:text-orange-500 transition-colors">{stat.num}</h3>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] md:text-xs">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}