
import React, { useRef } from 'react';
import { BrandData } from '../types';
import { ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';

interface BrandSectionProps { brand: BrandData; }

export const BrandSection: React.FC<BrandSectionProps> = ({ brand }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 450;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-32 bg-sb-midnight relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="relative">
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[0.9] mb-4">
              {brand.name} <br/><span className="text-sb-lavender opacity-60 italic">Trending Items</span>
            </h2>
            <h2 className="text-6xl md:text-8xl font-black text-sb-neon uppercase tracking-tighter">
               {brand.discountPercent}
            </h2>
          </div>
          <div className="flex gap-4">
            <button onClick={() => scroll('left')} className="p-5 rounded-sb-full border-2 border-white/10 text-white hover:bg-sb-neon hover:text-sb-midnight transition-all">
              <ChevronLeft className="w-7 h-7" />
            </button>
            <button onClick={() => scroll('right')} className="p-5 rounded-sb-full bg-white text-sb-midnight hover:bg-sb-neon transition-all group">
              <ChevronRight className="w-7 h-7 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex overflow-x-auto gap-10 pb-16 no-scrollbar snap-x snap-mandatory">
          {brand.topProducts.map((product) => (
            <div key={product.id} className="min-w-[340px] w-[340px] md:min-w-[480px] md:w-[480px] snap-center group">
              <div className="aspect-[3/4] overflow-hidden bg-white/5 rounded-sb-lg relative mb-10 shadow-2xl group-hover:shadow-[0_0_50px_rgba(228,255,56,0.1)] transition-all duration-500">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
                <div className="absolute bottom-6 right-6">
                   <div className="bg-sb-neon text-sb-midnight font-black px-6 py-3 rounded-sb-full text-xs shadow-2xl tracking-[0.2em] uppercase border border-white/10">
                    {product.price || 'NEW'}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                   <p className="text-xs font-black uppercase tracking-widest text-sb-aqua">{product.brand}</p>
                   <span className="text-white/40 font-black text-xs uppercase tracking-widest">{product.price}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase leading-[0.95] group-hover:text-sb-neon transition-colors">
                  {product.name}
                </h3>
                {product.editorialInsight && (
                   <p className="text-white/50 text-sm leading-relaxed font-medium line-clamp-4 italic">
                     {product.editorialInsight}
                   </p>
                )}
                <div className="pt-4">
                  <a href={product.link} className="group/link inline-flex items-center gap-6 text-white font-black text-xs uppercase tracking-[0.3em] py-4 px-10 rounded-sb-full bg-white/5 border border-white/10 hover:bg-sb-neon hover:text-sb-midnight transition-all w-full md:w-auto justify-center">
                    GET DISCOUNT
                    <ArrowRight className="w-5 h-5 group-hover/link:translate-x-2 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
