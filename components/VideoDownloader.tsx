
import React, { useState } from 'react';
import { Download, Link as LinkIcon, Facebook, Youtube, Video, Loader2, PlayCircle } from 'lucide-react';

interface VideoDownloaderProps {
  updateCoins: (amount: number) => void;
}

const VideoDownloader: React.FC<VideoDownloaderProps> = ({ updateCoins }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ title: string, thumbnail: string, url: string } | null>(null);

  const handleProcess = () => {
    if (!url.trim()) return;
    setLoading(true);
    // Simulate processing delay and fetching metadata
    setTimeout(() => {
      setResult({
        title: "Video Content Found",
        thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=300&h=200&auto=format&fit=crop",
        url: url
      });
      setLoading(false);
    }, 2000);
  };

  const handleDownload = () => {
    alert("Starting download... (In a real app, this would route to a backend media converter)");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#111111] p-6 rounded-3xl border dark:border-gray-800 space-y-4">
        <div className="flex items-center gap-3 text-red-500">
          <div className="p-2 bg-red-50 dark:bg-red-900/10 rounded-xl">
            <Download className="w-6 h-6" />
          </div>
          <h3 className="font-bold">Social Media Downloader</h3>
        </div>
        
        <p className="text-xs text-gray-400 font-medium">
          Paste the link of the Facebook, TikTok, or YouTube video you want to download.
        </p>

        <div className="relative">
          <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://youtube.com/watch?v=..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border dark:bg-gray-900 dark:border-gray-800 focus:ring-2 focus:ring-red-500 outline-none transition-all text-sm"
          />
        </div>

        <button
          onClick={handleProcess}
          disabled={loading || !url.trim()}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 active:scale-95 shadow-lg shadow-red-500/10"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <PlayCircle className="w-5 h-5" />}
          {loading ? 'Processing Link...' : 'Fetch Video Details'}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: <Facebook />, label: 'Facebook', color: 'text-blue-600' },
          { icon: <Youtube />, label: 'YouTube', color: 'text-red-600' },
          { icon: <Video />, label: 'TikTok', color: 'text-gray-900 dark:text-white' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-[#111111] p-3 rounded-2xl border dark:border-gray-800 flex flex-col items-center gap-1">
            <div className={`${item.color} mb-1`}>{item.icon}</div>
            <span className="text-[10px] font-bold text-gray-400 uppercase">{item.label}</span>
          </div>
        ))}
      </div>

      {result && (
        <div className="bg-white dark:bg-[#111111] p-4 rounded-3xl border dark:border-gray-800 animate-in slide-in-from-bottom-4">
          <div className="flex gap-4">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 shrink-0">
              <img src={result.thumbnail} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 py-1">
              <h4 className="font-bold text-sm mb-1">{result.title}</h4>
              <p className="text-[10px] text-gray-400 mb-4 truncate w-full">{result.url}</p>
              <button
                onClick={handleDownload}
                className="px-4 py-2 bg-red-600 text-white text-xs font-bold rounded-lg shadow-md active:scale-95"
              >
                Download MP4
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoDownloader;
