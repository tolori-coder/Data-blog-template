
import React from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartDataPoint, PollData, CampaignData } from '../types';
import { BEHAVIOR_POINTS } from '../constants';
import { Sparkles } from 'lucide-react';
import { SimilarBrands } from './SimilarBrands';

interface ChartsSectionProps {
  campaign: CampaignData;
  categoryData: ChartDataPoint[];
  poll: PollData;
}

const COLORS = ['#6523E3', '#071F45', '#53BEC8', '#B393FF'];

export const ChartsSection: React.FC<ChartsSectionProps> = ({ campaign, categoryData, poll }) => {
  return (
    <section id="insights" className="py-32 bg-sb-slate border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-20 text-center md:text-left">
            <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
               <Sparkles className="w-6 h-6 text-sb-violet" />
               <h2 className="text-xs font-black text-sb-violet uppercase tracking-[0.4em]">The Insights</h2>
            </div>
            <h3 className="text-4xl md:text-6xl font-black text-sb-midnight uppercase tracking-tighter">Student Spending Behaviours</h3>
        </div>

        {/* 3 Specific Points Section */}
        <div className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BEHAVIOR_POINTS.map((point, idx) => (
              <div 
                key={idx} 
                className="bg-white p-10 rounded-sb border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-sb-violet/30 group"
              >
                <div className="text-sb-violet font-black italic mb-6 text-2xl group-hover:scale-110 transition-transform inline-block">0{idx + 1}</div>
                <h4 className="text-2xl font-black text-sb-midnight mb-4 uppercase tracking-tighter leading-tight">
                  {point.title}
                </h4>
                <p className="text-gray-500 font-medium leading-relaxed text-base italic">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 border-t border-gray-200">
          {/* Spend Share Chart */}
          <div className="lg:col-span-1">
             <div className="bg-white border border-gray-100 rounded-sb-lg p-10 shadow-sm h-full flex flex-col items-center">
                <h4 className="text-2xl font-black text-sb-midnight mb-12 uppercase tracking-tighter w-full text-center">
                  Category breakdown:
                </h4>
                
                <div className="h-[400px] w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={140}
                        paddingAngle={8}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0)" />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #f3f4f6', borderRadius: '1rem', color: '#071F45', padding: '1rem' }}
                        itemStyle={{ color: '#6523E3', fontWeight: 'bold' }}
                      />
                      <Legend 
                        verticalAlign="bottom" 
                        height={36} 
                        iconType="circle"
                        formatter={(value) => <span className="text-sb-midnight text-xs font-black uppercase tracking-widest ml-2">{value}</span>}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
            </div>
          </div>

          {/* Similar Brands Section */}
          <div className="lg:col-span-1">
            <SimilarBrands />
          </div>

        </div>
      </div>
    </section>
  );
};
