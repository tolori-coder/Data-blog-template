
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ChartsSection } from './components/ChartsSection';
import { BrandSection } from './components/BrandSection';
import { Footer } from './components/Footer';
import { CAMPAIGNS } from './constants';
import { Filter, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [showReport, setShowReport] = useState(false);
  const [activeCampaignId, setActiveCampaignId] = useState(CAMPAIGNS[0].id);
  const [selectedBrandName, setSelectedBrandName] = useState<string>('Oner Active');

  const currentCampaign = CAMPAIGNS.find(c => c.id === activeCampaignId) || CAMPAIGNS[0];
  
  const campaignBrands = currentCampaign.brands.filter(b => b.name === selectedBrandName);
  const displayBrands = campaignBrands.length > 0 ? campaignBrands : [currentCampaign.brands[0]];

  const activeBrand = displayBrands[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [showReport, activeCampaignId]);

  const brandsMarquee = [
    "ASOS", "Oh Polly", "Gymshark", "Oner Active", "JD Sports", "Adidas", "Nike", "Lounge"
  ];

  if (!showReport) {
    return (
      <div className="min-h-screen bg-sb-violet text-white font-sans overflow-hidden">
        <Header />
        <main className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 overflow-hidden pt-20 pb-32">
          {/* Brand Accents */}
          <div className="absolute top-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-20 right-10 w-[30rem] h-[30rem] bg-sb-neon/10 rounded-full blur-3xl -z-10"></div>
          
          <div className="relative z-10 text-center max-w-6xl">
            <h1 className="text-5xl md:text-[8.5rem] font-black text-white leading-[0.85] tracking-tighter uppercase mb-8">
              What are students <br/><span className="text-sb-neon italic">actually buying?</span>
            </h1>

            <h2 className="text-xl md:text-3xl font-bold text-white/80 mb-16 max-w-4xl mx-auto leading-tight px-4">
              Want to know what students are buying with their Student Beans discount codes?
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <button 
                onClick={() => setShowReport(true)}
                className="group relative inline-flex items-center gap-6 px-16 py-8 bg-sb-neon text-sb-midnight font-black uppercase tracking-[0.15em] rounded-sb-full hover:bg-white transition-all transform hover:scale-105 shadow-[0_20px_60px_rgba(228,255,56,0.3)] text-lg w-full sm:w-auto"
              >
                Tell me more
                <div className="p-2 bg-sb-midnight rounded-full text-sb-neon group-hover:rotate-45 transition-transform duration-300">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </button>
            </div>
          </div>

          <div className="absolute bottom-0 w-full overflow-hidden whitespace-nowrap bg-white/10 py-10 backdrop-blur-sm border-t border-white/10">
             <div className="inline-block animate-marquee">
                {Array(4).fill(brandsMarquee).flat().map((brand, i) => (
                  <span key={i} className="text-sm font-black uppercase tracking-[0.4em] mx-12 text-white/50 hover:text-sb-neon transition-colors cursor-default">
                    {brand} <span className="text-sb-neon mx-6 opacity-40">•</span>
                  </span>
                ))}
             </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sb-slate text-sb-midnight selection:bg-sb-violet selection:text-white font-sans">
      <Header />
      <main>
        {/* Navigation Bar in Report */}
        <div className="pt-20 pb-6 px-4 bg-white sticky top-16 z-40 border-b border-gray-100 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-10 overflow-x-auto no-scrollbar w-full md:w-auto pb-4 md:pb-0">
               <button 
                onClick={() => setShowReport(false)}
                className="text-xs font-black tracking-[0.3em] uppercase text-sb-midnight/40 hover:text-sb-violet transition-colors flex items-center gap-2 pr-4 border-r border-gray-100"
              >
                <ArrowRight className="w-4 h-4 rotate-180" /> Back
               </button>
              {CAMPAIGNS.map((campaign) => (
                  <button
                    key={campaign.id}
                    onClick={() => setActiveCampaignId(campaign.id)}
                    className={`text-xs font-black tracking-[0.3em] uppercase transition-all relative pb-2 whitespace-nowrap ${
                      activeCampaignId === campaign.id ? 'text-sb-violet' : 'text-sb-midnight/40 hover:text-sb-midnight'
                    }`}
                  >
                    {campaign.title}
                    {activeCampaignId === campaign.id && (
                      <span className="absolute bottom-0 left-0 w-full h-1 bg-sb-violet rounded-full"></span>
                    )}
                  </button>
              ))}
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="flex items-center gap-2 shrink-0">
                 <Filter className="w-4 h-4 text-sb-violet" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-sb-midnight/30">Select Partner</span>
              </div>
              <select 
                value={selectedBrandName} 
                onChange={(e) => setSelectedBrandName(e.target.value)}
                className="bg-gray-50 border-2 border-gray-100 text-sb-midnight text-xs font-bold uppercase tracking-widest focus:border-sb-violet rounded-sb p-4 w-full md:w-64 transition-all outline-none appearance-none cursor-pointer hover:bg-white"
              >
                <option value="Oner Active">Oner Active</option>
                <option value="ASOS">ASOS</option>
                <option value="Oh Polly">Oh Polly</option>
              </select>
            </div>
          </div>
        </div>

        <Hero campaign={currentCampaign} activeBrand={activeBrand} />

        <div id="brands" className="bg-sb-midnight">
          {displayBrands.map((brand) => (
             <BrandSection key={`${currentCampaign.id}-${brand.name}`} brand={brand} />
          ))}
        </div>

        <ChartsSection 
          campaign={currentCampaign}
          categoryData={currentCampaign.categoryData} 
          poll={currentCampaign.poll}
        />

        <section className="py-40 relative overflow-hidden bg-white text-center border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 relative z-10">
             <h2 className="text-6xl md:text-8xl font-black mb-12 text-sb-midnight leading-[0.85] tracking-tighter uppercase">
               READY TO <span className="text-sb-violet italic">SAVE?</span>
             </h2>
             <a 
               href="https://accounts.studentbeans.com/uk/authorisation/sign-up?client_id=e55920fd-5410-4534-b926-b1214c85f64a&user_return_to=https%3A%2F%2Fwww.studentbeans.com%2Fuk"
               className="group inline-flex items-center gap-6 px-16 py-8 bg-sb-violet text-white font-black uppercase tracking-[0.2em] rounded-sb-full hover:bg-sb-midnight transition-all transform hover:scale-105 shadow-2xl text-lg"
             >
                Sign up to student beans today
                <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
             </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
