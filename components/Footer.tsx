
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-sb-dark border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-black tracking-tight text-white mb-6 block">
              Student<span className="text-sb-aqua">Beans</span>
            </span>
            <p className="text-gray-400 max-w-sm">
              Helping students save money on the brands they love. This report was generated using aggregated purchasing data from recent network performance.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Report</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-sb-neon">Download PDF</a></li>
              <li><a href="#" className="hover:text-sb-neon">Methodology</a></li>
              <li><a href="#" className="hover:text-sb-neon">Press Kit</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-sb-neon">Instagram</a></li>
              <li><a href="#" className="hover:text-sb-neon">TikTok</a></li>
              <li><a href="#" className="hover:text-sb-neon">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">© Student Beans. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-xs text-gray-400">System Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
