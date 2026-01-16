
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Send, Copy, Check, Loader2, Wand2 } from 'lucide-react';

const AIHelper: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a professional WhatsApp communication expert. The user wants to write or improve a message. 
        Context: "${prompt}". 
        Please provide 3 variations:
        1. Polite & Professional
        2. Casual & Friendly
        3. Creative & Fun
        Only return the messages, no extra talk. Label them clearly.`,
      });
      setResult(response.text || 'No response generated.');
    } catch (error) {
      console.error(error);
      setResult('Error generating message. Please check your API key or connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
        <div className="flex items-center gap-2 text-whatsapp-teal-bg">
          <Wand2 className="w-5 h-5" />
          <h3 className="font-semibold">Message Assistant</h3>
        </div>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. Help me ask my boss for a day off politely..."
          rows={3}
          className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all resize-none"
        />
        <button
          onClick={handleGenerate}
          disabled={loading || !prompt}
          className="w-full bg-[#128C7E] hover:bg-[#075E54] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-md"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          {loading ? 'Thinking...' : 'Craft Message'}
        </button>
      </div>

      {result && (
        <div className="bg-white p-6 rounded-2xl border border-whatsapp-green/20 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Suggested Variations</span>
            <button
              onClick={handleCopy}
              className={`flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${copied ? 'bg-whatsapp-green text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy All'}
            </button>
          </div>
          <div className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed font-sans">
            {result}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIHelper;
