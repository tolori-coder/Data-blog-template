
import React from 'react';
import { ShoppingBag } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 z-50 w-full backdrop-blur-xl bg-white/80 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          {/* Student Beans Full Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-sb-violet w-9 h-9 rounded-sb flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-sb-violet/30">
                <span className="text-sb-neon font-black text-2xl italic leading-none pr-0.5">S</span>
            </div>
            <div className="flex flex-col">
                <span className="text-[1.2rem] font-black tracking-tighter text-sb-midnight leading-[0.8]">Student</span>
                <span className="text-[1.2rem] font-black tracking-tighter text-sb-midnight leading-[0.8]">Beans</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="p-2.5 hover:bg-gray-50 rounded-full transition-colors relative">
            <ShoppingBag className="w-6 h-6 text-sb-midnight" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-sb-violet rounded-full border-2 border-white shadow-sm"></span>
          </button>
        </div>
      </div>
    </header>
  );
};
