
import React from 'react';
import { CampaignData, BrandData } from '../types';

interface HeroProps {
  campaign: CampaignData;
  activeBrand?: BrandData;
}

export const Hero: React.FC<HeroProps> = ({ campaign, activeBrand }) => {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-10 inline-block">
            <span className="text-sb-violet font-black text-xs tracking-[0.5em] uppercase px-6 py-2 bg-sb-violet/5 border border-sb-violet/10 rounded-sb-full">
              {campaign.title}
            </span>
          </div>
          
          <div className="relative w-full py-12">
             <div className="relative z-10 space-y-8">
                <h3 className="text-5xl md:text-[9rem] font-black text-sb-midnight leading-[0.85] tracking-tighter uppercase max-w-5xl mx-auto">
                   <span className="text-sb-violet italic">{activeBrand ? activeBrand.name : 'The Pulse'}</span>
                </h3>
                
                <div className="flex items-center justify-center gap-3">
                   <div className="h-2 w-16 bg-sb-violet rounded-full shadow-[0_4px_10px_rgba(101,35,227,0.2)]"></div>
                   <div className="h-2 w-4 bg-sb-lavender rounded-full"></div>
                   <div className="h-2 w-4 bg-sb-aqua rounded-full"></div>
                </div>

                <p className="max-w-3xl mx-auto text-xl md:text-3xl font-medium text-sb-midnight/40 mt-10 px-4 leading-snug">
                  {activeBrand 
                    ? `Here are what students were loving from ${activeBrand.name}`
                    : `Discover the defining trends for ${campaign.title}.`}
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
