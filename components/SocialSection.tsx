
import React from 'react';
import { SocialPost } from '../types';
import { Heart, MessageCircle, Share2, Music2, Instagram } from 'lucide-react';

interface SocialSectionProps {
  posts: SocialPost[];
}

export const SocialSection: React.FC<SocialSectionProps> = ({ posts }) => {
  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-8xl font-black text-sb-midnight leading-[0.85] tracking-tighter uppercase mb-8">
              THE <span className="text-sb-violet">SOCIETY</span> EDIT
            </h2>
            <p className="text-sm text-gray-400 uppercase tracking-[0.4em] font-black">Trending in the Community</p>
          </div>
          <a href="#" className="bg-sb-midnight text-white border-4 border-sb-midnight px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-sb-neon hover:text-sb-midnight transition-all shadow-xl">
            FOLLOW @STUDENTBEANS
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {posts.map((post) => (
             <div key={post.id} className="group cursor-pointer">
                {post.platform === 'tiktok' ? (
                    <div className="relative aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-4">
                        <img src={post.contentUrl} alt="TikTok" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all" />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90 p-8 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <div className="bg-sb-neon text-sb-midnight px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">LIVE</div>
                            </div>
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full border-2 border-sb-neon overflow-hidden">
                                        <img src={post.userAvatar} className="w-full h-full object-cover" />
                                    </div>
                                    <span className="text-white font-black text-sm tracking-tight">{post.username}</span>
                                </div>
                                <p className="text-white text-xs line-clamp-2 font-bold leading-relaxed tracking-tight">{post.caption}</p>
                                <div className="flex gap-6 text-white/90 border-t border-white/10 pt-4">
                                    <div className="flex items-center gap-2"><Heart className="w-4 h-4 text-sb-neon" /> <span className="text-[10px] font-black uppercase tracking-widest">{post.likes}</span></div>
                                    <div className="flex items-center gap-2"><MessageCircle className="w-4 h-4 text-sb-aqua" /> <span className="text-[10px] font-black uppercase tracking-widest">{post.comments}</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-4 border border-gray-100 flex flex-col h-full">
                        <div className="p-5 flex items-center gap-3 border-b border-gray-50">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sb-violet to-sb-neon p-[2px]">
                                <img src={post.userAvatar} className="w-full h-full rounded-full border border-white" />
                            </div>
                            <span className="text-sb-midnight font-black text-xs tracking-tight">{post.username}</span>
                            <Instagram className="w-4 h-4 ml-auto text-gray-300" />
                        </div>
                        <div className="aspect-square bg-gray-50 overflow-hidden">
                            <img src={post.contentUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                        </div>
                        <div className="p-6 space-y-4 flex-1">
                            <div className="flex gap-6 text-sb-midnight">
                                <Heart className="w-5 h-5 hover:text-red-500 transition-colors" />
                                <MessageCircle className="w-5 h-5 -rotate-90 hover:text-sb-violet transition-colors" />
                                <Share2 className="w-5 h-5 hover:text-sb-aqua transition-colors" />
                            </div>
                            <p className="text-xs text-gray-700 font-bold leading-relaxed line-clamp-3">
                                <span className="font-black text-sb-midnight mr-2">@{post.username}</span>
                                {post.caption}
                            </p>
                        </div>
                    </div>
                )}
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};
