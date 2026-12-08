import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Our Story</h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">More Than Just A Gym. <br/><span className="text-orange-500">It's A Lifestyle.</span></h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Founded in 2015, MYO Fitness Studio was born out of a simple idea: that fitness should be accessible, empowering, and transformative. We believe that everyone has the potential to be their best self, and we are here to provide the tools, the environment, and the support to make that happen.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Whether you are stepping into a gym for the very first time or you're a seasoned athlete looking to shatter your personal records, our facility is designed for you. We don't just build muscles; we build confidence and community.
            </p>
            <div className="space-y-3">
              {['World-class training facility', 'Over 50+ weekly classes', 'Customized nutrition plans', 'Supportive community vibe'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" size={20} />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-orange-500 translate-x-4 translate-y-4 rounded-2xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop" 
              alt="Gym Interior" 
              className="relative z-10 rounded-2xl w-full object-cover h-[500px]"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-[#111111] p-10 rounded-3xl border border-gray-800">
          {[
            { num: "8+", label: "Years Experience" },
            { num: "1.5k+", label: "Happy Members" },
            { num: "15", label: "Expert Trainers" },
            { num: "50+", label: "Weekly Classes" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <h3 className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">{stat.num}</h3>
              <p className="text-gray-400 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}