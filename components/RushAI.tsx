
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Loader2, Bot, User, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { UserProfile } from '../types';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface RushAIProps {
  user: UserProfile;
  updateCoins: (amount: number) => void;
}

const RushAI: React.FC<RushAIProps> = ({ user, updateCoins }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hello ${user.name}! I am RUSH AI, your personal WhatsApp tools assistant. How can I help you today?`,
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: input,
        config: {
          systemInstruction: "You are RUSH AI, a professional, friendly, and expert AI agent integrated into the WhatsTools Pro app. Your creator is Rush Dewon, a senior developer from Sri Lanka. You help users with WhatsApp productivity, message crafting, and tool explanations. Keep responses concise, helpful, and use emojis occasionally to stay friendly.",
          temperature: 0.7,
        },
      });

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text || "I'm sorry, I couldn't process that. Please try again.",
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      // Optional: Spend coins for advanced chat if desired
      // updateCoins(-1); 
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "System Error: Connection to RUSH AI servers failed. Please check your connectivity.",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-[#e5ddd5] dark:bg-[#0b141a] animate-in slide-in-from-right-4 duration-300">
      {/* Agent Info Bar */}
      <div className="bg-[#075E54] dark:bg-[#202c33] p-3 text-white flex items-center justify-between shadow-md border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center relative">
            <Bot className="w-6 h-6 text-green-300" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#075E54] rounded-full"></div>
          </div>
          <div>
            <h3 className="text-sm font-bold flex items-center gap-1">
              RUSH AI
              <ShieldCheck className="w-3 h-3 text-blue-300" />
            </h3>
            <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Online Agent</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <div className="px-2 py-1 bg-white/10 rounded-full text-[9px] font-bold border border-white/20 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-yellow-300" />
              GEN-3
           </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        <div className="flex justify-center mb-6">
          <span className="bg-[#dcf8c6] dark:bg-[#128c7e]/20 text-gray-600 dark:text-gray-400 text-[10px] px-3 py-1 rounded-lg uppercase font-bold shadow-sm">
            Encrypted Conversation
          </span>
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-2xl shadow-sm relative ${
                msg.sender === 'user'
                  ? 'bg-[#dcf8c6] dark:bg-[#005c4b] text-gray-800 dark:text-white rounded-tr-none'
                  : 'bg-white dark:bg-[#202c33] text-gray-800 dark:text-gray-100 rounded-tl-none border dark:border-gray-700'
              }`}
            >
              <p className="text-sm leading-relaxed">{msg.text}</p>
              <p className="text-[9px] text-gray-400 dark:text-gray-500 text-right mt-1">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
              {/* Message tail */}
              <div className={`absolute top-0 w-3 h-3 ${
                msg.sender === 'user' 
                  ? '-right-2 bg-[#dcf8c6] dark:bg-[#005c4b] [clip-path:polygon(0%_0%,0%_100%,100%_0%)]' 
                  : '-left-2 bg-white dark:bg-[#202c33] [clip-path:polygon(100%_0%,100%_100%,0%_0%)]'
              }`} />
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-white dark:bg-[#202c33] p-3 rounded-2xl rounded-tl-none shadow-sm border dark:border-gray-700">
               <div className="flex gap-1">
                 <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
                 <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-75"></div>
                 <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-150"></div>
               </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-[#f0f2f5] dark:bg-[#111b21] flex items-center gap-2 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] border-t dark:border-white/5">
        <div className="flex-1 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message to RUSH AI..."
            className="w-full bg-white dark:bg-[#2a3942] text-gray-800 dark:text-white pl-4 pr-12 py-3 rounded-full outline-none text-sm shadow-sm transition-all focus:ring-1 focus:ring-green-500/30"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
             <Zap className="w-4 h-4 text-gray-300" />
          </div>
        </div>
        <button
          onClick={handleSend}
          disabled={!input.trim() || loading}
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90 ${
            input.trim() && !loading ? 'bg-[#00a884] text-white' : 'bg-gray-300 dark:bg-[#2a3942] text-gray-500'
          }`}
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </button>
      </div>

      {/* Quick Suggestions */}
      {!messages.some(m => m.sender === 'user') && (
        <div className="absolute bottom-20 left-4 right-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide z-10">
           {['How to save status?', 'Make a fancy text', 'Help with bot hosting'].map(suggest => (
             <button
               key={suggest}
               onClick={() => { setInput(suggest); }}
               className="whitespace-nowrap bg-white/80 dark:bg-gray-800/80 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold text-gray-600 dark:text-gray-300 border border-white/50 dark:border-white/10 shadow-sm"
             >
               {suggest}
             </button>
           ))}
        </div>
      )}
    </div>
  );
};

export default RushAI;
