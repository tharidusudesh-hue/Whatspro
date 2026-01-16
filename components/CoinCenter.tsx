
import React, { useState } from 'react';
import { Coins, Play, Youtube, Zap, ShoppingCart, MessageCircle, ExternalLink, Loader2, Trophy } from 'lucide-react';

interface CoinCenterProps {
  updateCoins: (amount: number) => void;
}

const CoinCenter: React.FC<CoinCenterProps> = ({ updateCoins }) => {
  const [loading, setLoading] = useState(false);
  const [videoRewardReady, setVideoRewardReady] = useState(false);

  const youtubeLink = "https://youtube.com/@queen_vihangi?si=6fAHpzfX69zcWVui";
  const waContact = "+94705633921";

  const handleWatchVideo = () => {
    window.open(youtubeLink, '_blank');
    setLoading(true);
    // Simulate verification
    setTimeout(() => {
      setLoading(false);
      setVideoRewardReady(true);
    }, 5000);
  };

  const claimReward = () => {
    updateCoins(1);
    setVideoRewardReady(false);
  };

  const handleBuyCoins = () => {
    const url = `https://wa.me/${waContact}?text=${encodeURIComponent("Hey Free coins")}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Earn Section */}
      <div className="bg-white dark:bg-[#111111] p-6 rounded-3xl border dark:border-gray-800 space-y-4">
        <div className="flex items-center gap-2 text-amber-500">
          <Trophy className="w-6 h-6" />
          <h3 className="font-bold">Earn Free Coins</h3>
        </div>
        
        <div className="p-4 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-900/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <Youtube className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-bold">Watch & Earn</p>
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">1 Video = 1 Coin</p>
            </div>
          </div>
          
          {videoRewardReady ? (
            <button 
              onClick={claimReward}
              className="px-4 py-2 bg-amber-500 text-white text-xs font-bold rounded-xl animate-bounce"
            >
              Claim +1
            </button>
          ) : (
            <button 
              onClick={handleWatchVideo}
              disabled={loading}
              className="px-4 py-2 bg-gray-900 dark:bg-gray-800 text-white text-xs font-bold rounded-xl flex items-center gap-1 active:scale-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
              {loading ? 'Watching...' : 'Watch Now'}
            </button>
          )}
        </div>

        <p className="text-[10px] text-center text-gray-400 font-medium">
          Note: You must watch at least 30 seconds to earn the reward.
        </p>
      </div>

      {/* Buy Section */}
      <div className="bg-gradient-to-br from-whatsapp-green to-[#128C7E] p-6 rounded-3xl text-white space-y-4 shadow-xl shadow-green-500/10">
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-6 h-6" />
          <h3 className="font-bold">Store & Shop</h3>
        </div>
        
        <div className="space-y-3">
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">Unlimited Coins Pack</p>
              <p className="text-xs opacity-80">Lifetime Access to All Tools</p>
            </div>
            <p className="font-bold text-amber-300">Contact</p>
          </div>

          <button 
            onClick={handleBuyCoins}
            className="w-full bg-white text-whatsapp-teal-bg font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            Buy Coins via WhatsApp
          </button>
        </div>

        <div className="flex items-center gap-2 justify-center py-2 opacity-80">
          <Zap className="w-4 h-4 fill-current" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Instant Activation</span>
        </div>
      </div>
    </div>
  );
};

export default CoinCenter;
