
import React, { useState } from 'react';
import { Quote, Copy, Check, RefreshCw, Search } from 'lucide-react';

const CATEGORIES = {
  Motivation: [
    "Success is not final, failure is not fatal.",
    "Do something today that your future self will thank you for.",
    "Hustle until your haters ask if you're hiring.",
    "Your limit is only your imagination."
  ],
  Love: [
    "Every love story is beautiful, but ours is my favorite.",
    "You're the peanut butter to my jelly.",
    "I still fall for you every day.",
    "Together is a wonderful place to be."
  ],
  Funny: [
    "I’m on a seafood diet. I see food and I eat it.",
    "Life is short. Smile while you still have teeth.",
    "I'm not lazy, I'm just on energy saving mode.",
    "Reality called, so I hung up."
  ],
  Attitude: [
    "My life, my rules.",
    "Don't study me, you won't graduate.",
    "I'm not changed, I just grew up.",
    "Silence is the best response to a fool."
  ]
};

const CaptionQuotes: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<keyof typeof CATEGORIES>('Motivation');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-4 pb-10">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {Object.keys(CATEGORIES).map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as any)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${activeCategory === cat ? 'bg-blue-500 border-blue-500 text-white shadow-md' : 'bg-white border-gray-100 text-gray-500 hover:bg-gray-50'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3">
        {CATEGORIES[activeCategory].map((quote, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-4 group hover:border-blue-200 transition-colors">
            <p className="text-gray-700 font-medium leading-relaxed italic">"{quote}"</p>
            <div className="flex items-center justify-between pt-2 border-t border-gray-50">
              <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">{activeCategory}</span>
              <button
                onClick={() => handleCopy(quote, idx)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${copiedIndex === idx ? 'bg-blue-500 text-white' : 'bg-gray-50 text-blue-500 hover:bg-blue-100'}`}
              >
                {copiedIndex === idx ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedIndex === idx ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaptionQuotes;
