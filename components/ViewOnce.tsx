
import React, { useState, useRef } from 'react';
import { EyeOff, Download, HelpCircle, FileSearch, Trash2, ShieldAlert } from 'lucide-react';

interface ViewOnceItem {
  id: string;
  url: string;
  type: string;
}

const ViewOnce: React.FC = () => {
  const [items, setItems] = useState<ViewOnceItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // Explicitly type 'file' as 'File' to resolve 'unknown' type errors during mapping
    const newItems = Array.from(files).map((file: File) => ({
      id: Math.random().toString(36).substr(2, 9),
      url: URL.createObjectURL(file),
      type: file.type
    }));
    setItems(prev => [...newItems, ...prev]);
  };

  return (
    <div className="space-y-6">
      <div className="bg-orange-50 dark:bg-orange-900/10 p-4 rounded-2xl border border-orange-100 dark:border-orange-800/50 flex gap-4">
        <ShieldAlert className="w-6 h-6 text-orange-500 shrink-0" />
        <div className="text-xs text-orange-700 dark:text-orange-400">
          <p className="font-bold mb-1">About View Once</p>
          <p>This tool helps you process and keep files that were sent as "View Once" media. Once you select the file from your local storage, you can save it permanently.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#111111] p-8 rounded-3xl border border-dashed dark:border-gray-800 flex flex-col items-center justify-center text-center gap-4">
        <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500">
          <EyeOff className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h3 className="font-bold">Select View Once File</h3>
          <p className="text-xs text-gray-500">Find the cached media file to view it permanently.</p>
        </div>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="px-8 py-3 bg-whatsapp-green text-white rounded-xl font-bold shadow-lg shadow-green-500/20 active:scale-95 transition-all"
        >
          Select Media
        </button>
        <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
      </div>

      {items.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Processed Media</h4>
          <div className="grid grid-cols-1 gap-4">
            {items.map(item => (
              <div key={item.id} className="bg-white dark:bg-[#111111] p-4 rounded-2xl border dark:border-gray-800 flex items-center gap-4 group">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50">
                  {item.type.includes('image') ? (
                    <img src={item.url} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-orange-500 bg-orange-50">
                      <FileSearch className="w-8 h-8" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold truncate max-w-[150px]">{item.id}.png</p>
                  <p className="text-[10px] text-gray-400">{item.type}</p>
                </div>
                <div className="flex gap-2">
                  <a href={item.url} download={`view_once_${item.id}`} className="p-3 bg-whatsapp-green/10 text-whatsapp-green rounded-xl active:scale-90 transition-all">
                    <Download className="w-5 h-5" />
                  </a>
                  <button onClick={() => setItems(prev => prev.filter(i => i.id !== item.id))} className="p-3 bg-red-500/10 text-red-500 rounded-xl active:scale-90 transition-all">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewOnce;
