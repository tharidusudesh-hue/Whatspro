
import React, { useState } from 'react';
import { Copy, Check, Hash } from 'lucide-react';

const FANCY_MAPS: { [key: string]: (char: string) => string } = {
  'Bold': (c) => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D400 + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D41A + code - 97);
    return c;
  },
  'Italic': (c) => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D434 + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D44E + code - 97);
    return c;
  },
  'Script': (c) => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D49C + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D4B6 + code - 97);
    return c;
  },
  'Bubble': (c) => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1F130 + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x24D0 + code - 97);
    return c;
  },
  'Square': (c) => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1F170 + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x1F170 + code - 97);
    return c;
  }
};

const FancyText: React.FC = () => {
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const transform = (text: string, mapper: (c: string) => string) => {
    return text.split('').map(mapper).join('');
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type something fancy..."
          className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all text-lg font-medium"
        />
      </div>

      <div className="grid grid-cols-1 gap-3">
        {Object.entries(FANCY_MAPS).map(([name, mapper]) => {
          const result = transform(input || 'Example Text', mapper);
          return (
            <div key={name} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between group hover:border-whatsapp-green transition-colors">
              <div className="space-y-1 overflow-hidden">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{name}</span>
                <p className="text-xl text-gray-800 truncate pr-4">{result}</p>
              </div>
              <button
                onClick={() => handleCopy(result, name)}
                className={`p-3 rounded-xl transition-all ${copiedId === name ? 'bg-whatsapp-green text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
              >
                {copiedId === name ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FancyText;
