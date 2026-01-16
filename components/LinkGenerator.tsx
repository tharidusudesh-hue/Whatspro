
import React, { useState } from 'react';
import { Link as LinkIcon, Copy, Check, Share2 } from 'lucide-react';

const LinkGenerator: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const generatedLink = phone 
    ? `https://wa.me/${phone.replace(/\D/g, '')}${message ? `?text=${encodeURIComponent(message)}` : ''}` 
    : '';

  const handleCopy = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Phone Number (with Country Code)</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 15551234567"
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Custom Message (Optional)</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hello, I'm interested in..."
            rows={2}
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all resize-none"
          />
        </div>
      </div>

      {generatedLink && (
        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
          <label className="text-[10px] font-bold text-gray-400 uppercase">Your Link</label>
          <div className="p-3 bg-white border border-gray-100 rounded-lg text-xs text-blue-500 break-all font-mono">
            {generatedLink}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className={`flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${copied ? 'bg-whatsapp-green text-white' : 'bg-gray-900 text-white'}`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy Link'}
            </button>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: 'WhatsApp Direct Link', url: generatedLink });
                }
              }}
              className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <Share2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      )}

      {!phone && (
        <div className="p-8 text-center border-2 border-dashed border-gray-100 rounded-2xl">
          <p className="text-sm text-gray-400">Enter a phone number to generate a shareable WhatsApp link.</p>
        </div>
      )}
    </div>
  );
};

export default LinkGenerator;
