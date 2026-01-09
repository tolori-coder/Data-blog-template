
import React from 'react';
import { Product } from '../types';
import { ArrowRight, Quote } from 'lucide-react';

interface EditorialBlockProps { product: Product; reversed?: boolean; }

export const EditorialBlock: React.FC<EditorialBlockProps> = ({ product, reversed = false }) => {
  if (!product.editorialInsight) return null;

  return (
    <section className={`py-40 relative overflow-hidden ${reversed ? 'bg-sb-midnight' : 'bg-sb-midnight'}`}>
      {/* Dynamic color accent block */}
      <div className={`absolute top-0 bottom-0 ${reversed ? 'right-0' : 'left-0'} w-1/3 ${reversed ? 'bg-sb-violet' : 'bg-sb-aqua'} opacity-10 pointer-events-none`}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-20 md:gap-32`}>
          
          <div className="w-full md:w-5/12">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-sb-lg shadow-[0_0_80px_rgba(0,0,0,0.5)] relative z-10 border-8 border-white/5">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" />
              </div>
              <div className={`absolute -top-10 ${reversed ? '-right-10' : '-left-10'} w-full h-full border-[12px] ${reversed ? 'border-sb-violet' : 'border-sb-aqua'} opacity-20 rounded-sb-lg`}></div>
            </div>
          </div>

          <div className="w-full md:w-7/12 space-y-12 text-center md:text-left">
            <div className={`inline-flex items-center gap-3 px-6 py-3 ${reversed ? 'bg-sb-violet' : 'bg-sb-aqua'} text-sb-midnight rounded-sb-full shadow-2xl`}>
               <Quote className="w-4 h-4 fill-current" />
               <span className="text-[11px] font-black uppercase tracking-[0.3em]">The Edit</span>
            </div>
            
            <h2 className="text-5xl md:text-9xl font-black leading-[0.8] tracking-tighter uppercase text-white">
              {product.editorialTitle || product.name}
            </h2>
            
            <div className="max-w-2xl mx-auto md:mx-0">
              <p className="text-xl md:text-3xl font-medium leading-relaxed mb-16 text-white/50 italic">
                "{product.editorialInsight}"
              </p>
              
              <button className={`group relative inline-flex items-center gap-8 px-14 py-8 rounded-sb-full font-black uppercase tracking-[0.2em] text-sm transition-all shadow-2xl ${
                reversed ? 'bg-white text-sb-midnight hover:bg-sb-neon' : 'bg-sb-neon text-sb-midnight hover:bg-white'
              }`}>
                SHOP THE LOOK
                <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};