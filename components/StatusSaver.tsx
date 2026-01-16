
import React, { useState, useRef } from 'react';
import { Download, Share2, Plus, Image as ImageIcon, Video, Trash2, HelpCircle } from 'lucide-react';

interface StatusItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  name: string;
}

const StatusSaver: React.FC = () => {
  const [items, setItems] = useState<StatusItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // Fix: Explicitly type 'file' as 'File' to resolve 'unknown' type errors during mapping on lines 23-25
    const newItems: StatusItem[] = Array.from(files).map((file: File) => ({
      id: Math.random().toString(36).substr(2, 9),
      type: file.type.startsWith('video/') ? 'video' : 'image',
      url: URL.createObjectURL(file),
      name: file.name
    }));

    setItems(prev => [...newItems, ...prev]);
  };

  const handleDelete = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleDownload = (item: StatusItem) => {
    const a = document.createElement('a');
    a.href = item.url;
    a.download = item.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleShare = async (item: StatusItem) => {
    try {
      const response = await fetch(item.url);
      const blob = await response.blob();
      const file = new File([blob], item.name, { type: blob.type });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Check out this status!',
        });
      } else {
        alert('Share functionality is not supported in this browser for files.');
      }
    } catch (err) {
      console.error('Share error:', err);
    }
  };

  const filteredItems = items.filter(item => 
    filter === 'all' ? true : item.type === filter
  );

  return (
    <div className="space-y-4 pb-10">
      {/* Help Section */}
      <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex gap-3">
        <HelpCircle className="w-5 h-5 text-blue-500 shrink-0" />
        <div className="text-xs text-blue-700 leading-relaxed">
          <p className="font-bold mb-1">How to save statuses?</p>
          <ol className="list-decimal ml-4 space-y-1">
            <li>Open WhatsApp and watch the status you want to save.</li>
            <li>Statuses are stored in <strong>Internal Storage > WhatsApp > Media > .Statuses</strong>.</li>
            <li>Click "Add Status" below and select the file from that folder.</li>
          </ol>
        </div>
      </div>

      {/* Tabs & Action */}
      <div className="flex items-center justify-between">
        <div className="flex bg-white p-1 rounded-xl border border-gray-100 shadow-sm">
          {(['all', 'image', 'video'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${filter === f ? 'bg-whatsapp-green text-white shadow-sm' : 'text-gray-400'}`}
            >
              {f}
            </button>
          ))}
        </div>
        
        <button
          onClick={() => fileInputRef.current?.click()}
          className="p-3 bg-whatsapp-green text-white rounded-xl shadow-lg hover:shadow-whatsapp-green/20 transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          multiple
          accept="image/*,video/*"
          className="hidden"
        />
      </div>

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-2 gap-4">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group animate-in fade-in zoom-in duration-300">
              <div className="aspect-[4/5] relative bg-gray-50">
                {item.type === 'image' ? (
                  <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <video src={item.url} className="w-full h-full object-cover" />
                )}
                
                <div className="absolute top-2 right-2">
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 bg-black/40 text-white rounded-lg backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-10 h-10 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-3 flex items-center justify-between border-t border-gray-50">
                <button
                  onClick={() => handleDownload(item)}
                  className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold text-whatsapp-teal-bg hover:text-whatsapp-green transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Save
                </button>
                <div className="w-px h-4 bg-gray-100" />
                <button
                  onClick={() => handleShare(item)}
                  className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold text-gray-500 hover:text-blue-500 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-200 flex flex-col items-center justify-center text-center gap-4">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
            {filter === 'video' ? <Video className="w-8 h-8" /> : <ImageIcon className="w-8 h-8" />}
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-gray-800">No Statuses Found</h3>
            <p className="text-xs text-gray-400 px-4">Import the status files you want to save from your device storage.</p>
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="mt-2 px-6 py-2.5 bg-gray-900 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all"
          >
            Import Media
          </button>
        </div>
      )}

      {/* Storage Info */}
      <div className="p-4 bg-white rounded-2xl border border-gray-100 flex items-center gap-4">
        <div className="flex-1 space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase">Local Cache</span>
            <span className="text-[10px] font-bold text-gray-800">{items.length} Items</span>
          </div>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-whatsapp-green transition-all duration-500" style={{ width: `${Math.min(items.length * 10, 100)}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusSaver;
