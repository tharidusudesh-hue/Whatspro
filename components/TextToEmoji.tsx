
import React, { useState } from 'react';
import { Smile, Copy, Check, RefreshCcw } from 'lucide-react';

const TextToEmoji: React.FC = () => {
  const [text, setText] = useState('');
  const [emoji, setEmoji] = useState('🔥');
  const [copied, setCopied] = useState(false);

  const generatePattern = () => {
    if (!text) return '';
    // A simple pattern: surround each word or letter with emojis
    return text.split('').map(char => char === ' ' ? '   ' : `${emoji}${char}${emoji}`).join(' ');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatePattern());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Enter Text</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Select Emoji</label>
          <div className="flex gap-2 flex-wrap">
            {['🔥', '❤️', '✨', '⭐', '✅', '👑', '💎', '🌈'].map(e => (
              <button
                key={e}
                onClick={() => setEmoji(e)}
                className={`w-10 h-10 flex items-center justify-center rounded-xl border transition-all ${emoji === e ? 'bg-orange-50 border-orange-500 scale-110 shadow-sm' : 'bg-white border-gray-100'}`}
              >
                {e}
              </button>
            ))}
            <input 
              type="text" 
              maxLength={2} 
              value={emoji} 
              onChange={(e) => setEmoji(e.target.value)}
              className="w-10 h-10 text-center rounded-xl border border-gray-100 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
        </div>
      </div>

      {text && (
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200 min-h-[100px] flex items-center justify-center text-center">
            <p className="text-lg font-bold text-gray-800 break-all">
              {generatePattern()}
            </p>
          </div>
          
          <button
            onClick={handleCopy}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${copied ? 'bg-gray-900 text-white' : 'bg-orange-500 text-white shadow-lg active:scale-95'}`}
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            {copied ? 'Copied Pattern!' : 'Copy Emoji Text'}
          </button>
        </div>
      )}
    </div>
  );
};

export default TextToEmoji;
