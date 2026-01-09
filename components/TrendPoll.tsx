
import React, { useState } from 'react';
import { PollData } from '../types';
import { MessageCircleQuestion, CheckCircle2 } from 'lucide-react';

interface TrendPollProps {
  poll: PollData;
}

export const TrendPoll: React.FC<TrendPollProps> = ({ poll }) => {
  const [votedId, setVotedId] = useState<string | null>(null);

  const totalVotes = poll.options.reduce((acc, curr) => acc + curr.votes, 0) + (votedId ? 1 : 0);

  const handleVote = (id: string) => {
    if (!votedId) {
      setVotedId(id);
    }
  };

  return (
    <div className="bg-sb-midnight rounded-sb-lg p-10 shadow-2xl h-full flex flex-col justify-center border-t-8 border-sb-neon relative overflow-hidden">
      {/* Decorative pulse circles */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-sb-violet opacity-20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
      
      <div className="flex items-center gap-3 mb-10 relative z-10">
        <MessageCircleQuestion className="w-8 h-8 text-sb-neon" />
        <h4 className="text-2xl font-black text-white uppercase tracking-tighter italic">The Pulse Check</h4>
      </div>
      
      <p className="text-white font-bold mb-10 text-2xl leading-tight relative z-10">{poll.question}</p>

      <div className="space-y-6 relative z-10">
        {poll.options.map((option) => {
          const isSelected = votedId === option.id;
          const userVoteCount = isSelected ? 1 : 0;
          const percentage = Math.round(((option.votes + userVoteCount) / totalVotes) * 100) || 0;

          return (
            <div key={option.id} className="relative group">
              <button
                onClick={() => handleVote(option.id)}
                disabled={!!votedId}
                className={`w-full relative z-20 p-6 rounded-sb border-2 text-left transition-all duration-300 flex justify-between items-center
                  ${votedId 
                    ? 'border-transparent cursor-default' 
                    : 'border-white/10 hover:border-sb-neon hover:bg-white/5 cursor-pointer'
                  }
                  ${isSelected ? 'border-sb-neon shadow-[0_0_20px_rgba(228,255,56,0.2)]' : ''}
                `}
              >
                <div className="flex items-center gap-4">
                  <span className={`text-lg font-black uppercase tracking-tight ${isSelected ? 'text-sb-neon' : 'text-white'}`}>
                    {option.label}
                  </span>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-sb-neon" />}
                </div>
                {votedId && (
                  <span className={`text-2xl font-black ${isSelected ? 'text-sb-neon' : 'text-white/60'}`}>{percentage}%</span>
                )}
              </button>
              
              {/* Progress Bar */}
              {votedId && (
                <div className="absolute inset-0 z-10 p-1">
                   <div 
                    className={`h-full rounded-sb transition-all duration-1000 ease-out opacity-20
                      ${isSelected ? 'bg-sb-neon' : 'bg-white'}
                    `}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {votedId && (
        <div className="mt-12 pt-8 border-t border-white/10 text-center relative z-10">
          <p className="text-sm font-black text-white/40 uppercase tracking-[0.2em]">Verified Data Source • 84K Responses</p>
        </div>
      )}
    </div>
  );
};
