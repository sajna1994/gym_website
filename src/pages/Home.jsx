import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, ShieldCheck, HeartPulse, Trophy, Star, MapPin, Clock, Phone, Quote, ChevronRight, MessageCircle, X } from 'lucide-react';
// Add these imports at the VERY TOP of your Home.jsx file
import kayakImg from '../assets/gallery/kayaking.jpg';
import groupTripImg from '../assets/gallery/group-trip.jpg';
import gymFloorImg from '../assets/gallery/gym-interior.jpg';
import supplementsImg from '../assets/gallery/supplements.jpg';

export default function Home() {
  const [offsetY, setOffsetY] = useState(0);
  
  // State for the WhatsApp Modal
  const [isWaModalOpen, setIsWaModalOpen] = useState(false);
  const [waForm, setWaForm] = useState({ name: '', goal: 'Weight Loss', time: 'Morning' });

  // Parallax effect for the hero background
  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // WhatsApp Send Logic
  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const phoneNumber = "919495103460"; // Your Gym's Number with country code
    const message = `Hi MYO Fitness Studio! 👋%0A%0AMy name is *${waForm.name}*.%0AI am interested in joining.%0A%0A*Goal:* ${waForm.goal}%0A*Preferred Timing:* ${waForm.time}%0A%0APlease share the membership details and pricing.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    setIsWaModalOpen(false);
    setWaForm({ name: '', goal: 'Weight Loss', time: 'Morning' }); // Reset
  };

  // Real Google Reviews Data
  const reviews = [
    {
      name: "Dinar Jadhav",
      text: "I came to Malappuram from Mumbai and was worried about finding a good gym... To my surprise, I discovered Myo Fitness Studio, and it has exceeded all my expectations.",
      time: "5 months ago"
    },
    {
      name: "Deepaprabha Ap",
      text: "Trainers are really good. I trained under Rehmath and she has helped me in my strength building journey. Totally it was amazing experience. I totally recommend this gym.",
      time: "6 months ago"
    },
    {
      name: "Savad Khalid",
      text: "Myo Fitness Studio provides an exceptional workout environment, characterized by well-maintained equipment and highly supportive trainers. The facility is consistently clean.",
      time: "5 months ago"
    }
  ];

  return (
    <div className="flex flex-col bg-[#050505] overflow-x-hidden selection:bg-orange-500 selection:text-white relative">
      
      {/* =========================================
          1. CINEMATIC HERO SECTION
      ========================================= */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 scale-110"
          style={{ transform: `translateY(${offsetY * 0.4}px) scale(1.1)` }}
        >
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop" 
            alt="Gym Background" 
            className="w-full h-full object-cover opacity-30 grayscale-[30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-300 uppercase">Malappuram's Premier Fitness Destination</span>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 uppercase tracking-tighter leading-[0.9]">
            Unleash Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 drop-shadow-[0_0_30px_rgba(249,115,22,0.3)]">
              Potential
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Join MYO Fitness Studio and transform your body, mind, and spirit. State-of-the-art equipment, expert trainers, and a community that pushes you further.
          </p>
          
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

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <span className="text-[10px] font-bold tracking-widest text-white uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* =========================================
          2. INFINITE MARQUEE
      ========================================= */}
      <div className="bg-orange-500 py-4 overflow-hidden flex whitespace-nowrap transform -rotate-1 scale-105 z-20 relative shadow-2xl">
        <div className="animate-[marquee_20s_linear_infinite] flex gap-8 items-center text-black font-black uppercase tracking-widest text-xl">
          <span>Strength</span> <span className="text-white">•</span>
          <span>Endurance</span> <span className="text-white">•</span>
          <span>Discipline</span> <span className="text-white">•</span>
          <span>Ladies Only Floor</span> <span className="text-white">•</span>
          <span>Strength</span> <span className="text-white">•</span>
          <span>Endurance</span> <span className="text-white">•</span>
          <span>Discipline</span> <span className="text-white">•</span>
          <span>Ladies Only Floor</span> <span className="text-white">•</span>
          <span>Strength</span> <span className="text-white">•</span>
          <span>Endurance</span> <span className="text-white">•</span>
          <span>Discipline</span> <span className="text-white">•</span>
          <span>Ladies Only Floor</span> <span className="text-white">•</span>
        </div>
      </div>

      {/* =========================================
          3. STATS SECTION
      ========================================= */}
      <section className="py-20 relative z-10 -mt-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "4.9★", label: "Google Rating" },
              { value: "52+", label: "5-Star Reviews" },
              { value: "2", label: "Separate Floors" },
              { value: "6AM", label: "Opens Daily" },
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
          4. FEATURES SECTION
      ========================================= */}
      <section className="py-24 relative overflow-hidden">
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
          5. TESTIMONIALS SECTION
      ========================================= */}
      <section className="py-24 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-orange-500 font-bold tracking-[0.2em] uppercase mb-4">Don't Just Take Our Word For It</h2>
            <h3 className="text-4xl md:text-6xl font-black text-white uppercase">What Malappuram Says</h3>
            <div className="flex items-center justify-center gap-2 mt-4 text-yellow-500">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <span className="text-white font-bold ml-2">4.9 / 5 (52 Reviews)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-[#111] p-8 rounded-3xl border border-white/5 relative group hover:border-orange-500/30 transition-colors">
                <Quote className="absolute top-6 right-6 text-white/5 w-12 h-12 group-hover:text-orange-500/20 transition-colors" />
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">"{review.text}"</p>
                <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-lg">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{review.name}</h4>
                    <p className="text-gray-500 text-xs">{review.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a href="https://www.bing.com/search?q=myo%20fitness%20center%20kavungal%20malappuram" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-400 hover:text-white font-bold uppercase tracking-widest text-sm transition-colors border-b border-transparent hover:border-orange-500 pb-1">
              Read All 52 Reviews on Google <ArrowRight size={16} className="text-orange-500" />
            </a>
          </div>
        </div>
      </section>

      {/* =========================================
          6. LOCATION & HOURS BANNER
      ========================================= */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#111] to-[#0a0a0a] rounded-3xl border border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="flex flex-col md:flex-row gap-8 md:gap-16 w-full md:w-auto">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-orange-500" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider mb-1">Visit Us</h4>
                  <p className="text-gray-400 text-sm">Kavungal, Up Hill, Malappuram,<br/>Kerala 676505</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="text-orange-500" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider mb-1">Opening Hours</h4>
                  <p className="text-gray-400 text-sm">Mon - Sat: 6:00 AM – 9:30 PM<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>
            
            <a 
              href="tel:09495103460" 
              className="w-full md:w-auto bg-white text-black hover:bg-orange-500 hover:text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2 group"
            >
              <Phone size={18} /> Call 094951 03460
            </a>
          </div>
        </div>
      </section>

      {/* =========================================
          5.5 COMMUNITY & ADVENTURE SECTION
      ========================================= */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-orange-500 font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                <div className="w-8 h-[2px] bg-orange-500"></div> More Than Just Lifting
              </h2>
              <h3 className="text-4xl md:text-6xl font-black text-white uppercase leading-none">
                Community & <br/> Adventure
              </h3>
            </div>
            <p className="text-gray-400 max-w-md font-light">
              We believe fitness extends beyond the gym walls. Join us for our monthly outdoor trips, and community events.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
            <div className="md:col-span-2 relative rounded-3xl overflow-hidden group">
              <img src={kayakImg} alt="Kayaking Trip" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <span className="bg-orange-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 inline-block">Annual Trip</span>
                <h4 className="text-3xl font-black text-white uppercase">Adventure & Kayaking</h4>
                <p className="text-gray-300 mt-2 max-w-md">Building bonds outside the gym with thrilling water sports and nature trips.</p>
              </div>
            </div>

            <div className="grid grid-rows-2 gap-4">
              <div className="relative rounded-3xl overflow-hidden group">
                <img src={groupTripImg} alt="Group Outing" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                <h4 className="absolute bottom-4 left-4 text-xl font-bold text-white uppercase">Team Outings</h4>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-3xl overflow-hidden group">
                  <img src={gymFloorImg} alt="Gym Floor" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="relative rounded-3xl overflow-hidden group">
                  <img src={supplementsImg} alt="Supplements" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-[#111] p-8 md:p-12 rounded-3xl border border-white/5 flex flex-col md:flex-row gap-8 items-center">
             <div className="flex-1">
               <h3 className="text-2xl font-bold text-white mb-4 uppercase">More Than Just a Gym, We're a Family</h3>
               <p className="text-gray-400 leading-relaxed mb-4">
                 At MYO Fitness Studio, we know that true transformation happens when you are happy, motivated, and surrounded by good people. That's why we regularly organize trips, kayaking adventures, and community outings for our members.
               </p>
               <p className="text-gray-400 leading-relaxed">
                 These outings aren't just about fun—they're about building a support system. When you sweat together and adventure together, you push each other harder in the gym. Whether you're a beginner or a pro, you'll find a welcoming community here.
               </p>
             </div>
             <div className="w-full md:w-1/3 flex flex-col gap-4">
                <div className="bg-[#0a0a0a] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                  <span className="text-white font-bold">Monthly Trips</span>
                  <span className="text-orange-500 font-bold">1+</span>
                </div>
                <div className="bg-[#0a0a0a] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                  <span className="text-white font-bold">Adventure Sports</span>
                  <span className="text-orange-500 font-bold">Kayaking</span>
                </div>
                <div className="bg-[#0a0a0a] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                  <span className="text-white font-bold">Community Vibe</span>
                  <span className="text-orange-500 font-bold">100%</span>
                </div>
             </div>
          </div>

        </div>
      </section>

      {/* =========================================
          7. CTA SECTION
      ========================================= */}
      <section className="py-32 relative overflow-hidden bg-white">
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
          
          <div className="relative hidden lg:block w-96 h-96 bg-black rounded-full overflow-hidden border-8 border-white shadow-2xl z-20">
             <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover grayscale" alt="Trainer" />
             <div className="absolute inset-0 bg-orange-500/20 mix-blend-overlay"></div>
          </div>
        </div>
      </section>

      {/* =========================================
          FLOATING WHATSAPP BUTTON & MODAL
      ========================================= */}
      
      {/* The Button */}
      <button 
        onClick={() => setIsWaModalOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#1EBE5A] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-all duration-300 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-black text-xs font-bold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
          Chat with us!
        </span>
      </button>

      {/* The Modal */}
      {isWaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsWaModalOpen(false)}
          />
          
          {/* Modal Content */}
          <div className="relative bg-[#111] border border-white/10 rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl animate-fade-in-up">
            <button 
              onClick={() => setIsWaModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 rounded-full p-2"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <div className="w-12 h-12 bg-[#25D366]/20 rounded-xl flex items-center justify-center mb-4">
                <MessageCircle className="text-[#25D366]" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white uppercase">Start Your Journey</h3>
              <p className="text-gray-400 text-sm mt-1">Fill this out and we'll open WhatsApp to chat instantly.</p>
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={waForm.name}
                  onChange={(e) => setWaForm({...waForm, name: e.target.value})}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#25D366] transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Fitness Goal</label>
                <select 
                  value={waForm.goal}
                  onChange={(e) => setWaForm({...waForm, goal: e.target.value})}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#25D366] transition-colors appearance-none cursor-pointer"
                >
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                  <option>General Fitness</option>
                  <option>Ladies Only Floor Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Preferred Timing</label>
                <select 
                  value={waForm.time}
                  onChange={(e) => setWaForm({...waForm, time: e.target.value})}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#25D366] transition-colors appearance-none cursor-pointer"
                >
                  <option>Morning (6 AM - 10 AM)</option>
                  <option>Afternoon (10 AM - 4 PM)</option>
                  <option>Evening (4 PM - 9:30 PM)</option>
                </select>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#1EBE5A] text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 mt-2 uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(37,211,102,0.3)]"
              >
                Send on WhatsApp <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}