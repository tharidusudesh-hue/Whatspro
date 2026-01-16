
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ImageIcon, Wand2, Loader2, Download, RefreshCcw, Send, AlertCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface ImageGeneratorProps {
  user: UserProfile;
  updateCoins: (amount: number) => void;
}

const ImageGenerator: React.FC<ImageGeneratorProps> = ({ user, updateCoins }) => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dailyCount, setDailyCount] = useState(0);

  const MAX_DAILY = 10;

  useEffect(() => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('img_gen_date');
    if (savedDate !== today) {
      localStorage.setItem('img_gen_date', today);
      localStorage.setItem('img_gen_count', '0');
      setDailyCount(0);
    } else {
      setDailyCount(parseInt(localStorage.getItem('img_gen_count') || '0'));
    }
  }, []);

  const handleGenerate = async () => {
    if (dailyCount >= MAX_DAILY) {
      setError(`Daily limit of ${MAX_DAILY} images reached. Come back tomorrow!`);
      return;
    }
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: `Generate a vibrant, high-quality image suitable for a WhatsApp sticker or profile picture. Subject: ${prompt}`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        }
      });

      let foundImage = false;
      if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64Data = part.inlineData.data;
            setImageUrl(`data:image/png;base64,${base64Data}`);
            foundImage = true;
            break;
          }
        }
      }

      if (foundImage) {
        const newCount = dailyCount + 1;
        setDailyCount(newCount);
        localStorage.setItem('img_gen_count', newCount.toString());
      } else {
        setError('No image was returned. Please try a different prompt.');
      }
    } catch (err) {
      console.error('Image Generation Error:', err);
      setError('Failed to generate image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `whatstools-ai-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (!imageUrl) return;
    try {
      const blob = await (await fetch(imageUrl)).blob();
      const file = new File([blob], 'sticker.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'AI Sticker',
          text: 'Check out this sticker I made with WhatsTools Pro!'
        });
      } else {
        alert('Sharing is not supported on this browser.');
      }
    } catch (err) {
      console.error('Share Error:', err);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-[#111111] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-purple-600">
            <ImageIcon className="w-5 h-5" />
            <h3 className="font-semibold">AI Sticker Creator</h3>
          </div>
          <div className="text-[10px] font-bold text-gray-400 uppercase">
            {MAX_DAILY - dailyCount} Remaining Today
          </div>
        </div>
        
        <p className="text-xs text-gray-500">
          Describe what you want to create (e.g., "A cute cat wearing sunglasses as a cartoon sticker").
        </p>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your image..."
          rows={3}
          className="w-full p-4 rounded-xl border border-gray-200 dark:bg-gray-900 dark:border-gray-800 focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none text-sm"
        />

        <button
          onClick={handleGenerate}
          disabled={loading || !prompt.trim() || dailyCount >= MAX_DAILY}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-md active:scale-95"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
          {dailyCount >= MAX_DAILY ? 'Daily Limit Reached' : loading ? 'Generating...' : 'Generate AI Image'}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-xl text-sm flex items-start gap-3 border border-red-100 dark:border-red-900/20">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {imageUrl && (
        <div className="bg-white dark:bg-[#111111] p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm animate-in zoom-in duration-300">
          <div className="aspect-square w-full rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-900 relative group">
            <img src={imageUrl} alt="Generated AI" className="w-full h-full object-contain" />
          </div>
          
          <div className="grid grid-cols-2 gap-3 mt-4">
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              Save
            </button>
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 py-3 bg-whatsapp-green hover:bg-[#20bd5a] text-white rounded-xl font-medium transition-colors shadow-sm"
            >
              <Send className="w-4 h-4" />
              Share
            </button>
          </div>
          
          <button
            onClick={() => setImageUrl(null)}
            className="w-full mt-3 flex items-center justify-center gap-1 text-[10px] text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest font-bold"
          >
            <RefreshCcw className="w-3 h-3" />
            Clear and Try Another
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageGenerator;
