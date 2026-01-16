
import React from 'react';
// Import ChevronRight from lucide-react to fix the "Cannot find name 'ChevronRight'" error.
import { Youtube, ExternalLink, TrendingUp, Search, Tag, Users, PlayCircle, Star, ChevronRight } from 'lucide-react';

const YoutubeSection: React.FC = () => {
  const channelLink = "https://youtube.com/@queen_vihangi?si=6fAHpzfX69zcWVui";

  const handleVisit = () => {
    window.open(channelLink, '_blank');
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Official Channel Card */}
      <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <Youtube className="w-24 h-24 absolute -right-6 -bottom-6 opacity-20 rotate-12" />
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full border-2 border-white/30 overflow-hidden bg-white/10 flex items-center justify-center">
               <Star className="w-8 h-8 fill-amber-300 text-amber-300" />
            </div>
            <div>
              <h3 className="font-bold text-xl">Official Channel</h3>
              <p className="text-xs opacity-80">Queen Vihangi Official Hub</p>
            </div>
          </div>
          
          <div className="flex gap-4 text-center">
            <div className="flex-1 bg-white/10 rounded-2xl p-2 border border-white/10">
              <p className="text-xs font-bold">100K+</p>
              <p className="text-[10px] opacity-70 uppercase">Fans</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-2xl p-2 border border-white/10">
              <p className="text-xs font-bold">Daily</p>
              <p className="text-[10px] opacity-70 uppercase">Uploads</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-2xl p-2 border border-white/10">
              <p className="text-xs font-bold">Sri Lanka</p>
              <p className="text-[10px] opacity-70 uppercase">Region</p>
            </div>
          </div>

          <button 
            onClick={handleVisit}
            className="w-full bg-white text-red-600 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg"
          >
            <PlayCircle className="w-5 h-5 fill-current" />
            Visit Channel
          </button>
        </div>
      </div>

      {/* SEO Tools Mockup */}
      <div className="space-y-4">
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] px-2">Creator Tools (Beta)</h4>
        
        <div className="grid grid-cols-1 gap-3">
          {[
            { icon: <Search className="w-5 h-5 text-blue-500" />, title: "Keyword Explorer", desc: "Find trending keywords for your niche." },
            { icon: <Tag className="w-5 h-5 text-purple-500" />, title: "Tag Generator", desc: "Auto-generate viral tags for videos." },
            { icon: <TrendingUp className="w-5 h-5 text-green-500" />, title: "Audit Assistant", desc: "Check if your video SEO is optimized." },
            { icon: <Users className="w-5 h-5 text-orange-500" />, title: "Collab Finder", desc: "Discover other creators nearby." },
          ].map((tool, idx) => (
            <button 
              key={idx}
              className="bg-white dark:bg-[#111111] p-5 rounded-2xl border dark:border-gray-800 flex items-center gap-4 text-left hover:border-red-500/30 transition-all active:scale-95 shadow-sm"
            >
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                {tool.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold opacity-90">{tool.title}</p>
                <p className="text-[10px] text-gray-500 font-medium">{tool.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Promotion Panel */}
      <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 p-6 rounded-3xl text-center space-y-2">
        <p className="text-xs font-bold text-red-600">Want to promote your video here?</p>
        <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed">
          Get your channel featured in the "Creators" status bar or as a primary hub. Contact our developer team for details.
        </p>
      </div>
    </div>
  );
};

export default YoutubeSection;
