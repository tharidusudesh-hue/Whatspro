
import React, { useState, useEffect } from 'react';
import { Zap, Link as LinkIcon, CheckCircle, AlertCircle, Coins, Loader2 } from 'lucide-react';
import { UserProfile } from '../types';

interface AutoReactProps {
  user: UserProfile;
  updateCoins: (amount: number) => void;
}

const AutoReact: React.FC<AutoReactProps> = ({ user, updateCoins }) => {
  const [channelUrl, setChannelUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [dailyCount, setDailyCount] = useState(0);

  const DAILY_LIMIT = 1000;
  const COST_PER_REQUEST = 5;

  useEffect(() => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('react_gen_date');
    if (savedDate !== today) {
      localStorage.setItem('react_gen_date', today);
      localStorage.setItem('react_gen_count', '0');
      setDailyCount(0);
    } else {
      setDailyCount(parseInt(localStorage.getItem('react_gen_count') || '0'));
    }
  }, []);

  const handleStart = () => {
    if (dailyCount >= DAILY_LIMIT) {
      setError("Daily reaction limit (1K) reached.");
      return;
    }
    if (user.coins < COST_PER_REQUEST) {
      setError("Not enough coins! Earn coins in the Coin Center.");
      return;
    }
    if (!channelUrl.includes('whatsapp.com/channel/')) {
      setError("Invalid WhatsApp Channel link.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    // Simulate service processing
    setTimeout(() => {
      updateCoins(-COST_PER_REQUEST);
      const newCount = dailyCount + 100; // Simulated batch
      setDailyCount(newCount);
      localStorage.setItem('react_gen_count', newCount.toString());
      setSuccess(true);
      setLoading(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#111111] p-6 rounded-3xl border dark:border-gray-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-yellow-500">
            <Zap className="w-6 h-6 fill-current" />
            <h3 className="font-bold">Auto React Service</h3>
          </div>
          <div className="px-3 py-1 bg-amber-50 dark:bg-amber-900/10 rounded-full flex items-center gap-1 text-[10px] text-amber-600 font-bold border border-amber-100 dark:border-amber-900/20">
            <Coins className="w-3 h-3" />
            {COST_PER_REQUEST} Coins
          </div>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed">
          Boost your WhatsApp Channel posts with instant reactions. Paste your channel link below.
        </p>

        <div className="relative">
          <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="url"
            value={channelUrl}
            onChange={(e) => setChannelUrl(e.target.value)}
            placeholder="https://whatsapp.com/channel/..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border dark:bg-gray-900 dark:border-gray-800 focus:ring-2 focus:ring-yellow-500 outline-none transition-all text-sm"
          />
        </div>

        <button
          onClick={handleStart}
          disabled={loading || !channelUrl.trim() || dailyCount >= DAILY_LIMIT}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 active:scale-95 shadow-lg shadow-yellow-500/20"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
          {loading ? 'Broadcasting Reactions...' : 'Start Auto Reactions'}
        </button>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase">
            <span>Daily Usage</span>
            <span>{dailyCount} / {DAILY_LIMIT}</span>
          </div>
          <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-yellow-500 transition-all duration-1000" style={{ width: `${(dailyCount/DAILY_LIMIT)*100}%` }} />
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-2xl border border-red-100 dark:border-red-900/20 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-xs font-bold">{error}</p>
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-50 dark:bg-green-900/10 text-green-600 dark:text-green-400 rounded-2xl border border-green-100 dark:border-green-900/20 flex items-start gap-3 animate-in fade-in zoom-in">
          <CheckCircle className="w-5 h-5 shrink-0" />
          <div className="text-xs">
            <p className="font-bold">Success!</p>
            <p className="opacity-80">Reactions are being sent to your channel. It may take 1-5 minutes to reflect.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutoReact;
