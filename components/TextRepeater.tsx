
import React, { useState } from 'react';
import { Repeat, Copy, Check, Trash2 } from 'lucide-react';

const TextRepeater: React.FC = () => {
  const [text, setText] = useState('');
  const [count, setCount] = useState(10);
  const [newline, setNewline] = useState(true);
  const [copied, setCopied] = useState(false);

  const getRepeatedText = () => {
    if (!text) return '';
    return Array(Number(count)).fill(text).join(newline ? '\n' : ' ');
  };

  const handleCopy = () => {
    const result = getRepeatedText();
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Text to Repeat</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="I love WhatsApp!"
          rows={3}
          className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all resize-none"
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 space-y-2">
          <label className="text-sm font-medium text-gray-700">Repeat Count ({count})</label>
          <input
            type="range"
            min="1"
            max="1000"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-whatsapp-green"
          />
        </div>
        <div className="flex items-center gap-2 mt-6">
          <label className="text-xs font-medium text-gray-500 uppercase">New Line</label>
          <button
            onClick={() => setNewline(!newline)}
            className={`w-10 h-5 rounded-full relative transition-colors ${newline ? 'bg-whatsapp-green' : 'bg-gray-300'}`}
          >
            <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${newline ? 'translate-x-5' : ''}`} />
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          disabled={!text}
          className="flex-1 bg-gray-900 hover:bg-black text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-30"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Copy Result'}
        </button>
        <button
          onClick={() => { setText(''); setCount(10); }}
          className="p-3 bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-xl transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {text && (
        <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200 max-h-40 overflow-y-auto">
          <pre className="text-xs text-gray-600 whitespace-pre-wrap font-mono">
            {getRepeatedText()}
          </pre>
        </div>
      )}
    </div>
  );
};

export default TextRepeater;
