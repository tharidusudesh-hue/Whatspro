
import React from 'react';
import { MessageCircle, Mail, Send, ExternalLink, Headphones, Clock, Globe } from 'lucide-react';

const ContactUs: React.FC = () => {
  const waContact = "+94705633921";
  const email = "support@whatstoolspro.lk";

  const handleWA = () => {
    window.open(`https://wa.me/${waContact}?text=${encodeURIComponent("Hey Support! I need help with WhatsTools Pro.")}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="bg-green-600 p-8 rounded-3xl text-white space-y-2 relative overflow-hidden shadow-xl shadow-green-500/20">
        <Headphones className="w-12 h-12 opacity-20 absolute -right-2 -bottom-2 rotate-12" />
        <h3 className="text-xl font-bold">Contact Us</h3>
        <p className="text-xs opacity-80 font-medium">We're here to help you. Reach out to us via any of these channels.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <button 
          onClick={handleWA}
          className="bg-white dark:bg-[#111111] p-6 rounded-3xl border dark:border-gray-800 flex items-center gap-4 group active:scale-95 transition-all shadow-sm"
        >
          <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500">
            <MessageCircle className="w-6 h-6 fill-current" />
          </div>
          <div className="flex-1 text-left">
            <h4 className="font-bold text-sm">WhatsApp Support</h4>
            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">Instant Replies</p>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-300" />
        </button>

        <a 
          href={`mailto:${email}`}
          className="bg-white dark:bg-[#111111] p-6 rounded-3xl border dark:border-gray-800 flex items-center gap-4 group active:scale-95 transition-all shadow-sm"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
            <Mail className="w-6 h-6" />
          </div>
          <div className="flex-1 text-left">
            <h4 className="font-bold text-sm">Email Support</h4>
            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">Replies in 24h</p>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-300" />
        </a>

        <div className="bg-white dark:bg-[#111111] p-6 rounded-3xl border dark:border-gray-800 flex items-center gap-4 shadow-sm opacity-60">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-500">
            <Send className="w-6 h-6" />
          </div>
          <div className="flex-1 text-left">
            <h4 className="font-bold text-sm">Telegram Group</h4>
            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">Coming Soon</p>
          </div>
        </div>
      </div>

      <div className="p-6 bg-gray-50 dark:bg-gray-900/30 rounded-3xl space-y-4">
        <div className="flex items-center gap-3">
          <Clock className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs font-bold opacity-80">Working Hours</p>
            <p className="text-[10px] text-gray-400">Mon - Fri: 9:00 AM - 6:00 PM (IST)</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Globe className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs font-bold opacity-80">Region</p>
            <p className="text-[10px] text-gray-400">Sri Lanka (Official HQ)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
