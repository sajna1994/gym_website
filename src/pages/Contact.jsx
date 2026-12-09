import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Clock, Navigation } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', goal: 'General Fitness' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. Your Gym's WhatsApp Number (Include country code, no + sign)
    const phoneNumber = "919495103460"; 

    // 2. Format the message using %0A for line breaks
    const text = `*New Website Enquiry* 🏋️‍♂️%0A%0A` +
                 `*Name:* ${formData.name}%0A` +
                 `*Email:* ${formData.email}%0A` +
                 `*Goal:* ${formData.goal}%0A%0A` +
                 `*Message:*%0A${formData.message}`;

    // 3. Create the WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;

    // 4. Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    // 5. Show the success message on the page
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '', goal: 'General Fitness' });
    
    // 6. Reset the form after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tighter">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto font-light text-lg">
            Ready to start? Have a question about memberships? Drop us a line or visit us directly at our Malappuram studio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* LEFT COLUMN: Contact Details & Map */}
          <div className="space-y-6">
            
            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Location Card */}
              <div className="bg-[#111] p-6 rounded-2xl border border-white/5 hover:border-orange-500/30 transition-colors group">
                <div className="bg-orange-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="text-orange-500" size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Location</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Kavungal, Up Hill,<br/>
                  Malappuram, Kerala<br/>
                  676505, India
                </p>
              </div>

              {/* Phone Card */}
              <div className="bg-[#111] p-6 rounded-2xl border border-white/5 hover:border-orange-500/30 transition-colors group">
                <div className="bg-orange-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Phone className="text-orange-500" size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Phone</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <a href="tel:09495103460" className="hover:text-orange-500 transition-colors">094951 03460</a>
                </p>
              </div>

              {/* Hours Card */}
              <div className="bg-[#111] p-6 rounded-2xl border border-white/5 hover:border-orange-500/30 transition-colors group sm:col-span-2">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-500/10 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                    <Clock className="text-orange-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-wide">Opening Hours</h3>
                    <p className="text-gray-400 text-sm">Monday - Saturday: <span className="text-white font-semibold">6:00 AM – 9:30 PM</span> <span className="text-orange-500 mx-2">|</span> Sunday: <span className="text-red-400 font-semibold">Closed</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="bg-[#111] p-2 rounded-3xl border border-white/5 h-[350px] relative overflow-hidden group">
              <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/5 transition-colors pointer-events-none z-10 rounded-3xl"></div>
              <iframe 
                title="MYO Fitness Studio Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.98866259534!2d76.0956943!3d11.0333023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64e5bb2655555%3A0x6b881df8c6a9c6d4!2sMYO%20FITNESS%20STUDIO!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '1rem' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[30%] contrast-[1.1] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
            
            <a 
              href="https://maps.google.com/?q=MYO+FITNESS+STUDIO+Malappuram" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-white/5 hover:bg-white/10 text-white py-4 rounded-xl border border-white/10 flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-sm transition-all"
            >
              <Navigation size={18} className="text-orange-500" /> Get Directions
            </a>
          </div>

          {/* RIGHT COLUMN: Contact Form */}
          <div className="bg-[#111] p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none"></div>

            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 relative z-10">
                <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
                  <Send className="text-green-500" size={40} />
                </div>
                <h3 className="text-3xl font-black text-white mb-4 uppercase">Redirecting to WhatsApp...</h3>
                <p className="text-gray-400 font-light">Please press send in the WhatsApp window to complete your enquiry.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-wide">Send us a message</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-[#050505] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder-gray-600"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-[#050505] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder-gray-600"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Primary Goal</label>
                  <select 
                    value={formData.goal}
                    onChange={(e) => setFormData({...formData, goal: e.target.value})}
                    className="w-full bg-[#050505] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all appearance-none cursor-pointer"
                  >
                    <option>General Fitness</option>
                    <option>Weight Loss</option>
                    <option>Muscle Gain</option>
                    <option>Personal Training</option>
                    <option>Ladies Only Floor Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Message</label>
                  <textarea 
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-[#050505] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all resize-none placeholder-gray-600"
                    placeholder="Tell us about your fitness goals..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="group relative w-full bg-[#25D366] hover:bg-[#1EBE5A] text-white font-bold py-5 rounded-xl transition-all transform hover:scale-[1.02] flex justify-center items-center gap-3 uppercase tracking-widest text-sm overflow-hidden shadow-[0_0_20px_rgba(37,211,102,0.2)] hover:shadow-[0_0_30px_rgba(37,211,102,0.4)]"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                  Send via WhatsApp <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}