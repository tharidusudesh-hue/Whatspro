
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, BookOpen } from 'lucide-react';

const FAQS = [
  {
    q: "How do I save a WhatsApp Status?",
    a: "Open WhatsApp and view the status first. Then open WhatsTools Pro, go to 'Status Saver', and click 'Import Media'. Select the folder 'Android > media > com.whatsapp > WhatsApp > Media > .Statuses' if you are on a compatible device."
  },
  {
    q: "How to earn more coins?",
    a: "You can earn coins by watching sponsored videos in the 'Coin Center'. Each video watched earns you 1 coin. You can also contact support to buy unlimited coin packs."
  },
  {
    q: "What is the Auto React daily limit?",
    a: "To ensure safety and reliability, we limit Auto Reactions to 1,000 per day per user account."
  },
  {
    q: "Is my data safe?",
    a: "Yes, WhatsTools Pro does not store your private WhatsApp messages. All local processing happens on your device, and AI requests are handled securely via encrypted connections."
  },
  {
    q: "How to use AI Sticker maker?",
    a: "Describe your image in the prompt box (e.g., 'Angry bird with a hat'). The AI will generate a unique image. You can generate up to 10 photos daily for free."
  }
];

const HelpCenter: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <div className="bg-blue-600 p-8 rounded-3xl text-white space-y-2 relative overflow-hidden shadow-xl shadow-blue-500/20">
        <BookOpen className="w-12 h-12 opacity-20 absolute -right-2 -bottom-2 rotate-12" />
        <h3 className="text-xl font-bold">Help Center</h3>
        <p className="text-xs opacity-80 font-medium">Find answers to common questions and learn how to use WhatsTools like a pro.</p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="bg-white dark:bg-[#111111] rounded-2xl border dark:border-gray-800 overflow-hidden shadow-sm transition-all">
            <button 
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full flex items-center justify-between p-5 text-left font-bold text-sm"
            >
              <span className="opacity-80">{faq.q}</span>
              {openIdx === idx ? <ChevronUp className="w-4 h-4 text-blue-500" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
            </button>
            {openIdx === idx && (
              <div className="px-5 pb-5 pt-0 text-xs text-gray-500 leading-relaxed animate-in slide-in-from-top-2 duration-300">
                <div className="h-px w-full bg-gray-50 dark:bg-gray-800 mb-4" />
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-gray-100 dark:bg-gray-900/50 p-6 rounded-3xl text-center space-y-2">
        <p className="text-xs font-bold text-gray-500">Still have questions?</p>
        <p className="text-[10px] text-gray-400">Our customer support team is available 24/7 to help you.</p>
      </div>
    </div>
  );
};

export default HelpCenter;
