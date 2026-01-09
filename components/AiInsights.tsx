
import React, { useEffect, useState } from 'react';
import { Sparkles, BarChart3 } from 'lucide-react';
import { generateInsights } from '../services/geminiService';
import { CampaignData } from '../types';

interface AiInsightsProps {
  campaign: CampaignData;
}

export const AiInsights: React.FC<AiInsightsProps> = ({ campaign }) => {
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoading(true);
      try {
        const jsonString = await generateInsights(campaign);
        const parsed = JSON.parse(jsonString);
        if (Array.isArray(parsed)) {
          setInsights(parsed);
        } else {
          setInsights(["Data analysis unavailable."]);
        }
      } catch (e) {
        setInsights([
            "Luxury basics are the new uniform.",
            "Midnight shopping hits peak volume.",
            "Values drive checkout, not just price."
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, [campaign.id]);

  return (
    <section id="insights" className="py-12 relative bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-sb-neon p-2 rounded-full">
              <Sparkles className="w-5 h-5 text-sb-midnight" />
            </div>
            <h2 className="text-xl font-black text-sb-midnight uppercase tracking-widest">Deep Dive</h2>
          </div>

          <div className="flex-1 w-full">
            {loading ? (
              <div className="flex gap-4 animate-pulse">
                <div className="h-6 bg-gray-100 rounded w-full"></div>
                <div className="h-6 bg-gray-100 rounded w-full hidden md:block"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
                {insights.map((insight, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <span className="text-sb-violet font-black italic">0{idx + 1}</span>
                    <p className="text-sm font-bold text-sb-midnight uppercase tracking-wider leading-relaxed">
                      {insight}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
