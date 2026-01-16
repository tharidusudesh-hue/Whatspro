
import React, { useState } from 'react';
import { Ghost, Copy, Check } from 'lucide-react';

const BlankMessage: React.FC = () => {
  const [size, setSize] = useState('1');
  const [copied, setCopied] = useState(false);

  const getBlankText = () => {
    const char = '\u200B'; // Zero-width space or similar empty chars
    // WhatsApp often needs a more "physical" but invisible character combination
    const line = '\u200F\u200F\u200F\u200F\u200F \n'; 
    return line.repeat(Number(size));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getBlankText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex p-4 rounded-full bg-gray-50 text-gray-400">
          <Ghost className="w-8 h-8" />
        </div>
        <h3 className="font-semibold text-gray-800">Invisible Message</h3>
        <p className="text-xs text-gray-400 px-4">Send a blank message that looks empty but can be sent as a real text.</p>
      </div>

      <div className="space-y-4">
        <label className="text-xs font-bold text-gray-400 uppercase block">Size / Number of Lines</label>
        <div className="flex gap-2">
          {['1', '5', '10', '20'].map((val) => (
            <button
              key={val}
              onClick={() => setSize(val)}
              className={`flex-1 py-3 rounded-xl border font-medium transition-all ${size === val ? 'bg-whatsapp-green border-whatsapp-green text-white shadow-md' : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50'}`}
            >
              {val}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleCopy}
        className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${copied ? 'bg-gray-900 text-white' : 'bg-[#128C7E] text-white shadow-lg active:scale-95'}`}
      >
        {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
        {copied ? 'Copied Blank Text!' : 'Copy Blank Message'}
      </button>

      <div className="bg-gray-50 p-4 rounded-xl border border-dashed border-gray-200 text-center">
        <span className="text-[10px] text-gray-400 font-mono italic">Preview of blank space below:</span>
        <div className="h-10 bg-white/50 mt-2 border border-gray-100 rounded"></div>
      </div>
    </div>
  );
};

export default BlankMessage;
