import React from 'react';
import { Globe, Send } from 'lucide-react';

export default function Trainers() {
  const trainers = [
    { name: "Marcus Thorne", role: "Head Strength Coach", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop" },
    { name: "Elena Rodriguez", role: "HIIT & Conditioning", img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop" },
    { name: "David Chen", role: "CrossFit Specialist", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop" },
    { name: "Sarah Jenkins", role: "Yoga & Mobility", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Meet The Team</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Our trainers aren't just experts in their fields; they are dedicated mentors who will push you to be your absolute best.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl">
              <img src={trainer.img} alt={trainer.name} className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" />

<div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent opacity-90"></div>              
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                <p className="text-orange-500 font-medium mb-4">{trainer.role}</p>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {/* Replaced brand icons */}
                  <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-orange-500 transition-colors"><Globe size={18} /></a>
                  <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-orange-500 transition-colors"><Send size={18} /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}