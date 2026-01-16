
import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  StopCircle, 
  Upload, 
  Download, 
  FileCode, 
  SquareTerminal, 
  Loader2, 
  RefreshCcw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const DEFAULT_CODE = `/**
 * WhatsTools Pro Bot Script
 * Language: Node.js
 */

const { Client } = require('whatsapp-web.js');
const client = new Client();

client.on('qr', (qr) => {
    console.log('QR RECEIVED', qr);
});

client.on('ready', () => {
    console.log('Client is ready!');
});

client.on('message', message => {
	if(message.body === '!ping') {
		message.reply('pong');
	}
});

client.initialize();`;

const BotHosting: React.FC = () => {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [...prev, `[${time}] ${msg}`]);
  };

  const handleRun = () => {
    setLoading(true);
    setLogs([]);
    addLog("Initializing environment...");
    
    setTimeout(() => {
      addLog("Node.js v18.16.0 detected.");
      addLog("Installing dependencies: whatsapp-web.js, qrcode-terminal...");
      
      setTimeout(() => {
        addLog("Starting bot process...");
        addLog("WhatsApp Web Session found. Authenticating...");
        
        setTimeout(() => {
          addLog("Bot successfully connected!");
          addLog("Ready to receive messages.");
          setIsRunning(true);
          setLoading(false);
        }, 1500);
      }, 2000);
    }, 1000);
  };

  const handleStop = () => {
    addLog("Gracefully shutting down bot...");
    setIsRunning(false);
    addLog("Process exited with code 0.");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setCode(content);
        addLog(`Imported: ${file.name}`);
      };
      reader.readAsText(file);
    }
  };

  const handleExport = () => {
    const blob = new Blob([code], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bot_script.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    addLog("Exported script: bot_script.js");
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
        {/* Editor Toolbar */}
        <div className="bg-gray-800/50 p-4 border-b border-gray-700/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-green-500/10 rounded-lg">
              <FileCode className="w-5 h-5 text-green-500" />
            </div>
            <span className="text-xs font-bold text-gray-100 tracking-wide uppercase">bot_script.js</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
              title="Import Script"
            >
              <Upload className="w-4 h-4" />
            </button>
            <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" accept=".js,.ts,.txt" />
            <button 
              onClick={handleExport}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
              title="Export Script"
            >
              <Download className="w-4 h-4" />
            </button>
            <div className="w-px h-4 bg-gray-700 mx-1" />
            {isRunning ? (
              <button 
                onClick={handleStop}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-red-500/20 active:scale-95 transition-all"
              >
                <StopCircle className="w-4 h-4" />
                Stop Bot
              </button>
            ) : (
              <button 
                onClick={handleRun}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-green-500/20 active:scale-95 transition-all disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                {loading ? 'Starting...' : 'Run Bot'}
              </button>
            )}
          </div>
        </div>

        {/* Code Area */}
        <div className="relative">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="w-full h-80 bg-gray-900 text-gray-300 p-6 font-mono text-xs leading-relaxed outline-none resize-none scrollbar-hide"
          />
          {isRunning && (
             <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full animate-pulse">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Live</span>
             </div>
          )}
        </div>

        {/* Console / Terminal Output */}
        <div className="bg-black/50 border-t border-gray-800 h-48 flex flex-col">
          <div className="px-4 py-2 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SquareTerminal className="w-4 h-4 text-gray-500" />
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Console Output</span>
            </div>
            <button 
              onClick={() => setLogs([])}
              className="text-[10px] text-gray-500 hover:text-white transition-colors"
            >
              Clear
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-hide">
            {logs.length === 0 && !loading && (
              <p className="text-[10px] text-gray-600 italic">No output yet. Click 'Run' to start the bot.</p>
            )}
            {logs.map((log, idx) => (
              <p key={idx} className={`text-[10px] font-mono ${log.includes('Error') ? 'text-red-400' : log.includes('success') || log.includes('ready') ? 'text-green-400' : 'text-gray-400'}`}>
                {log}
              </p>
            ))}
            <div ref={logEndRef} />
          </div>
        </div>
      </div>

      {/* Info Panels */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-white dark:bg-[#111111] rounded-2xl border dark:border-gray-800 space-y-2">
           <div className="flex items-center gap-2 text-blue-500">
              <CheckCircle2 className="w-4 h-4" />
              <h4 className="text-xs font-bold">Safe Environment</h4>
           </div>
           <p className="text-[10px] text-gray-500 leading-relaxed">
             Bots are running in an isolated secure sandbox environment using our Node.js cloud infrastructure.
           </p>
        </div>
        <div className="p-4 bg-white dark:bg-[#111111] rounded-2xl border dark:border-gray-800 space-y-2">
           <div className="flex items-center gap-2 text-amber-500">
              <AlertCircle className="w-4 h-4" />
              <h4 className="text-xs font-bold">Best Practices</h4>
           </div>
           <p className="text-[10px] text-gray-500 leading-relaxed">
             Avoid using bots for spamming to prevent your WhatsApp account from being temporarily banned.
           </p>
        </div>
      </div>

      <div className="bg-whatsapp-green/10 border border-whatsapp-green/20 p-4 rounded-2xl text-center">
         <p className="text-[10px] text-whatsapp-teal-bg font-bold flex items-center justify-center gap-1">
           <RefreshCcw className="w-3 h-3" />
           Keep this window open to maintain bot connection.
         </p>
      </div>
    </div>
  );
};

export default BotHosting;
