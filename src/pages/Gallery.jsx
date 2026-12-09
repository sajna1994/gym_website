import React from 'react';
import { Camera, PlayCircle } from 'lucide-react';

export default function Gallery() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase mb-4">
            Gym <span className="text-orange-500">Gallery</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our facilities, view our workout sessions, and see our community adventures.
          </p>
        </div>

        {/* Photos Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 uppercase tracking-wider border-b border-white/10 pb-4">
            <Camera className="text-orange-500" /> Photos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
             {/* Add your <img> tags here */}
             <div className="bg-[#111] aspect-square rounded-2xl border border-white/5 flex items-center justify-center text-gray-500">Image 1</div>
             <div className="bg-[#111] aspect-square rounded-2xl border border-white/5 flex items-center justify-center text-gray-500">Image 2</div>
             <div className="bg-[#111] aspect-square rounded-2xl border border-white/5 flex items-center justify-center text-gray-500">Image 3</div>
          </div>
        </div>

        {/* Videos Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 uppercase tracking-wider border-b border-white/10 pb-4">
            <PlayCircle className="text-orange-500" /> Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Add your video iframes or <video> tags here */}
            <div className="bg-[#111] aspect-video rounded-2xl border border-white/5 flex items-center justify-center text-gray-500">Video Player 1</div>
            <div className="bg-[#111] aspect-video rounded-2xl border border-white/5 flex items-center justify-center text-gray-500">Video Player 2</div>
          </div>
        </div>

      </div>
    </div>
  );
}