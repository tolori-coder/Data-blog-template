
import React from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';

const SIMILAR_BRANDS = [
  {
    name: 'JD Sports',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=200',
    link: '#'
  },
  {
    name: 'Gymshark',
    imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=200',
    link: '#'
  },
  {
    name: 'Adidas',
    imageUrl: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=200',
    link: '#'
  }
];

export const SimilarBrands: React.FC = () => {
  return (
    <div className="bg-sb-midnight rounded-sb-lg p-10 shadow-2xl h-full flex flex-col border-t-8 border-sb-neon relative overflow-hidden">
      {/* Decorative pulse circles */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-sb-violet opacity-20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
      
      <div className="flex items-start gap-3 mb-10 relative z-10">
        <ShoppingBag className="w-8 h-8 text-sb-neon shrink-0 mt-1" />
        <h4 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">
          See what people are buying from <span className="text-sb-neon">similar brands:</span>
        </h4>
      </div>
      
      <div className="grid grid-cols-1 gap-4 relative z-10 flex-1">
        {SIMILAR_BRANDS.map((brand) => (
          <a
            key={brand.name}
            href={brand.link}
            className="group flex items-center gap-6 p-4 rounded-sb bg-white/5 border border-white/10 hover:border-sb-neon hover:bg-white/10 transition-all duration-300 h-24"
          >
            <div className="w-16 h-16 rounded-sb overflow-hidden bg-white/10 shrink-0 border border-white/5">
              <img 
                src={brand.imageUrl} 
                alt={brand.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
              />
            </div>
            <div className="flex-1 flex items-center">
              {/* Brand names removed as per "just keep the logo" request */}
              <div className="h-0.5 flex-1 bg-white/5 group-hover:bg-sb-neon/20 transition-colors"></div>
            </div>
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-sb-neon group-hover:text-sb-midnight text-white transition-all">
              <ArrowRight className="w-5 h-5" />
            </div>
          </a>
        ))}
      </div>
      
      <div className="mt-12 pt-8 border-t border-white/10 text-center relative z-10">
        <p className="text-xs font-black text-white/40 uppercase tracking-[0.2em]">Verified Performance Data • Global Retailers</p>
      </div>
    </div>
  );
};
