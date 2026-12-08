import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, ShieldCheck, HeartPulse, Trophy, Users, Clock, ChevronRight } from 'lucide-react';

export default function Home() {
  const [offsetY, setOffsetY] = useState(0);
  
  // Parallax effect for the hero background
  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col bg-[#050505] overflow-x-hidden selection:bg-orange-500 selection:text-white">
      
      {/* =========================================
          1. CINEMATIC HERO SECTION
      ========================================= */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <div 
          className="absolute inset-0 z-0 scale-110"
          style={{ transform: `translateY(${offsetY * 0.4}px) scale(1.1)` }}
        >
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop" 
            alt="Gym Background" 
            className="w-full h-full object-cover opacity-30 grayscale-[30%]"
          />
          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          {/* Subtitle Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-300 uppercase">The Ultimate Fitness Experience</span>
          </div>

          {/* Massive Typography */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 uppercase tracking-tighter leading-[0.9]">
            Unleash Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 drop-shadow-[0_0_30px_rgba(249,115,22,0.3)]">
              Potential
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Join MYO Fitness Studio and transform your body, mind, and spirit. State-of-the-art equipment, expert trainers, and a community that pushes you further.
          </p>
          
          {/* Premium Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link 
              to="/contact" 
              className="group relative bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-full font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.4)] flex items-center justify-center gap-3 w-full sm:w-auto overflow-hidden"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
              Start Your Journey <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/classes" 
              className="group bg-transparent border border-white/20 hover:border-white/50 text-white px-10 py-5 rounded-full font-bold uppercase tracking-wider text-sm transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              Explore Classes <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform text-orange-500" />
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <span className="text-[10px] font-bold tracking-widest text-white uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* =========================================
          2. INFINITE MARQUEE (Sports Brand Style)
      ========================================= */}
      <div className="bg-orange-500 py-4 overflow-hidden flex whitespace-nowrap transform -rotate-1 scale-105 z-20 relative shadow-2xl">
        <div className="animate-[marquee_20s_linear_infinite] flex gap-8 items-center text-black font-black uppercase tracking-widest text-xl">
          <span>Strength</span> <span className="text-white">•</span>
          <span>Endurance</span> <span className="text-white">•</span>
          <span>Discipline</span> <span className="text-white">•</span>
          <span>Community</span> <span className="text-white">•</span>
          <span>Strength</span> <span className="text-white">•</span>
          <span>Endurance</span> <span className="text-white">•</span>
          <span>Discipline</span> <span className="text-white">•</span>
          <span>Community</span> <span className="text-white">•</span>
           <span>Strength</span> <span className="text-white">•</span>
          <span>Endurance</span> <span className="text-white">•</span>
          <span>Discipline</span> <span className="text-white">•</span>
          <span>Community</span> <span className="text-white">•</span>
        </div>
      </div>

      {/* =========================================
          3. STATS SECTION (Glassmorphism)
      ========================================= */}
      <section className="py-20 relative z-10 -mt-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "500+", label: "Active Members" },
              { value: "15+", label: "Expert Trainers" },
              { value: "50+", label: "Weekly Classes" },
              { value: "24/7", label: "Gym Access" },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl p-8 text-center hover:bg-white/10 transition-colors group">
                <h3 className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-orange-500 transition-colors">{stat.value}</h3>
                <p className="text-xs font-bold tracking-widest uppercase text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          4. FEATURES SECTION (Interactive Cards)
      ========================================= */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-orange-500 font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                <div className="w-8 h-[2px] bg-orange-500"></div> Why Choose Us
              </h2>
              <h3 className="text-4xl md:text-6xl font-black text-white uppercase leading-none">The MYO <br/> Difference</h3>
            </div>
            <p className="text-gray-400 max-w-md font-light">
              We don't just build bodies; we build character. Our facility is designed to push your limits in a premium environment.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Flame, title: "Intense Workouts", desc: "High-intensity training programs designed to burn fat and build lean muscle fast.", color: "from-orange-500/20 to-transparent" },
              { icon: ShieldCheck, title: "Expert Guidance", desc: "Certified personal trainers who tailor every workout to your specific goals and fitness level.", color: "from-blue-500/20 to-transparent" },
              { icon: HeartPulse, title: "Holistic Health", desc: "We focus on nutrition, recovery, and mental well-being alongside physical training.", color: "from-red-500/20 to-transparent" }
            ].map((feature, idx) => (
              <div 
                key={idx} 
                className="group relative bg-[#0a0a0a] p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Hover Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 group-hover:bg-orange-500">
                    <feature.icon className="text-white" size={32} />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-4 uppercase tracking-wide">{feature.title}</h4>
                  <p className="text-gray-400 leading-relaxed font-light">{feature.desc}</p>
                  
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-sm font-bold tracking-wider uppercase text-white/50 group-hover:text-white transition-colors cursor-pointer">
                    Learn More <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform text-orange-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          5. CTA SECTION (High Contrast)
      ========================================= */}
      <section className="py-32 relative overflow-hidden bg-white">
        {/* Diagonal Orange Stripe */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-500 skew-x-12 transform origin-bottom translate-x-20 z-0 hidden lg:block"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black text-black mb-6 uppercase tracking-tighter leading-none">
              Ready to Make <br/> a <span className="text-orange-500">Change?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-10 font-medium">
              Your first week is on us. Experience the MYO Fitness Studio environment today. No commitments, just results.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/contact" className="bg-black text-white px-10 py-5 rounded-full font-bold uppercase tracking-wider text-sm hover:bg-orange-500 transition-colors shadow-xl flex items-center gap-2">
                Claim Free Pass <Trophy size={18} />
              </Link>
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Limited Time Only</span>
            </div>
          </div>
          
          {/* Optional: Add an image or graphic here for the right side */}
          <div className="relative hidden lg:block w-96 h-96 bg-black rounded-full overflow-hidden border-8 border-white shadow-2xl z-20">
             <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover grayscale" alt="Trainer" />
             <div className="absolute inset-0 bg-orange-500/20 mix-blend-overlay"></div>
          </div>
        </div>
      </section>

    </div>
  );
}