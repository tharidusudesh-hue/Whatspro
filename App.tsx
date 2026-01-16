
import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Repeat, 
  Type, 
  Sparkles, 
  Ghost, 
  Link as LinkIcon,
  ChevronLeft,
  Settings as SettingsIcon,
  Image as ImageIcon,
  Smile,
  Quote,
  Footprints,
  QrCode,
  LogOut,
  Download,
  EyeOff,
  Moon,
  Sun,
  User,
  Coins,
  Play,
  Zap,
  Youtube as YoutubeIcon,
  Video,
  HelpCircle,
  Headphones,
  MessageSquareText,
  ChevronRight,
  Terminal,
  Gift,
  Bot,
  MessageCircle
} from 'lucide-react';
import { ToolType, Tool, UserProfile } from './types';
import ToolCard from './components/ToolCard';
import DirectChat from './components/DirectChat';
import TextRepeater from './components/TextRepeater';
import FancyText from './components/FancyText';
import AIHelper from './components/AIHelper';
import BlankMessage from './components/BlankMessage';
import LinkGenerator from './components/LinkGenerator';
import ImageGenerator from './components/ImageGenerator';
import TextToEmoji from './components/TextToEmoji';
import CaptionQuotes from './components/CaptionQuotes';
import WalkAndChat from './components/WalkAndChat';
import QRGenerator from './components/QRGenerator';
import StatusSaver from './components/StatusSaver';
import ViewOnce from './components/ViewOnce';
import VideoDownloader from './components/VideoDownloader';
import AutoReact from './components/AutoReact';
import CoinCenter from './components/CoinCenter';
import Login from './components/Login';
import Signup from './components/Signup';
import Settings from './components/Settings';
import StatusTray from './components/StatusTray';
import HelpCenter from './components/HelpCenter';
import ContactUs from './components/ContactUs';
import Feedback from './components/Feedback';
import BotHosting from './components/BotHosting';
import YoutubeSection from './components/YoutubeSection';
import RushAI from './components/RushAI';

const TOOLS: Tool[] = [
  {
    id: 'rush-ai',
    title: 'RUSH AI Agent',
    description: 'Advanced chatbot agent for smart conversations.',
    icon: <Bot className="w-6 h-6 text-green-400" />,
  },
  {
    id: 'direct-chat',
    title: 'Direct Chat',
    description: 'Send messages to unsaved numbers instantly.',
    icon: <MessageSquare className="w-6 h-6" />,
  },
  {
    id: 'youtube-section',
    title: 'YouTube Hub',
    description: 'Official channel & YouTube SEO toolset.',
    icon: <YoutubeIcon className="w-6 h-6 text-red-600" />,
  },
  {
    id: 'bot-hosting',
    title: 'Bot Hosting',
    description: 'Host and run Node.js WhatsApp bots.',
    icon: <Terminal className="w-6 h-6 text-green-500" />,
  },
  {
    id: 'status-saver',
    title: 'Status Saver',
    description: 'Save & share high-quality statuses.',
    icon: <Download className="w-6 h-6" />,
  },
  {
    id: 'image-generator',
    title: 'AI Sticker',
    description: 'Turn your text into custom stickers (10/day).',
    icon: <ImageIcon className="w-6 h-6 text-purple-500" />,
  },
  {
    id: 'video-downloader',
    title: 'Downloader',
    description: 'Download FB, TikTok, and YT videos.',
    icon: <Video className="w-6 h-6 text-red-500" />,
  },
  {
    id: 'auto-react',
    title: 'Auto React',
    description: 'Boost your WhatsApp Channel reactions.',
    icon: <Zap className="w-6 h-6 text-yellow-500" />,
  },
  {
    id: 'coin-center',
    title: 'Coin Center',
    description: 'Earn coins by watching videos.',
    icon: <Coins className="w-6 h-6 text-amber-500" />,
  },
  {
    id: 'view-once',
    title: 'View Once',
    description: 'View and save "View Once" media files.',
    icon: <EyeOff className="w-6 h-6 text-orange-500" />,
  },
  {
    id: 'qr-generator',
    title: 'QR Generator',
    description: 'Create unique WhatsApp QR codes.',
    icon: <QrCode className="w-6 h-6 text-blue-500" />,
  },
  {
    id: 'ai-helper',
    title: 'AI Message',
    description: 'Smart Gemini-powered message crafter.',
    icon: <Sparkles className="w-6 h-6 text-yellow-500" />,
  },
  {
    id: 'text-to-emoji',
    title: 'Text Emoji',
    description: 'Convert letters to emoji patterns.',
    icon: <Smile className="w-6 h-6 text-orange-500" />,
  },
  {
    id: 'walk-chat',
    title: 'Walk & Chat',
    description: 'Chat safely while you move.',
    icon: <Footprints className="w-6 h-6 text-gray-500" />,
  },
  {
    id: 'fancy-text',
    title: 'Fancy Fonts',
    description: 'Stylish decorative font styles.',
    icon: <Type className="w-6 h-6" />,
  },
];

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType | 'settings' | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [showGift, setShowGift] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (user && user.coins === undefined) {
      const savedCoins = parseInt(localStorage.getItem(`coins_${user.email}`) || '5');
      setUser(prev => prev ? { ...prev, coins: savedCoins } : null);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`coins_${user.email}`, user.coins.toString());
    }
  }, [user?.coins]);

  const handleAuth = (u: { email: string }) => {
    const isNew = !localStorage.getItem(`coins_${u.email}`);
    const initialCoins = isNew ? 5 : parseInt(localStorage.getItem(`coins_${u.email}`) || '5');
    setUser({ ...u, name: u.email.split('@')[0], avatar: '', coins: initialCoins });
    if (isNew) {
      setShowGift(true);
      setTimeout(() => setShowGift(false), 5000);
    }
  };

  if (!user) {
    return authMode === 'login' 
      ? <Login onLogin={handleAuth} onToggle={() => setAuthMode('signup')} />
      : <Signup onSignup={handleAuth} onToggle={() => setAuthMode('login')} />;
  }

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const updateCoins = (amount: number) => {
    setUser(prev => prev ? { ...prev, coins: Math.max(0, prev.coins + amount) } : null);
  };

  const renderTool = () => {
    switch (activeTool) {
      case 'direct-chat': return <DirectChat />;
      case 'text-repeater': return <TextRepeater />;
      case 'fancy-text': return <FancyText />;
      case 'ai-helper': return <AIHelper />;
      case 'blank-message': return <BlankMessage />;
      case 'link-generator': return <LinkGenerator />;
      case 'image-generator': return <ImageGenerator user={user} updateCoins={updateCoins} />;
      case 'text-to-emoji': return <TextToEmoji />;
      case 'captions': return <CaptionQuotes />;
      case 'walk-chat': return <WalkAndChat />;
      case 'qr-generator': return <QRGenerator />;
      case 'status-saver': return <StatusSaver />;
      case 'view-once': return <ViewOnce />;
      case 'video-downloader': return <VideoDownloader updateCoins={updateCoins} />;
      case 'auto-react': return <AutoReact user={user} updateCoins={updateCoins} />;
      case 'coin-center': return <CoinCenter updateCoins={updateCoins} />;
      case 'help-center': return <HelpCenter />;
      case 'contact-us': return <ContactUs />;
      case 'feedback': return <Feedback />;
      case 'bot-hosting': return <BotHosting />;
      case 'youtube-section': return <YoutubeSection />;
      case 'rush-ai': return <RushAI user={user} updateCoins={updateCoins} />;
      case 'settings': return <Settings user={user} onUpdateUser={setUser} onBack={() => setActiveTool(null)} onSignOut={() => setUser(null)} />;
      default: return null;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-gray-50 text-black'}`}>
      
      {/* Gift Notification */}
      {showGift && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-[100] w-[90%] bg-amber-500 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="p-2 bg-white/20 rounded-full animate-bounce">
            <Gift className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider">Welcome Gift!</p>
            <p className="text-sm font-extrabold">Congratulations you earning now 5 coins</p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`${theme === 'dark' ? 'bg-[#111111]' : 'bg-[#075E54]'} text-white p-4 sticky top-0 z-50 shadow-lg border-b ${theme === 'dark' ? 'border-gray-800' : 'border-whatsapp-teal-bg'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {activeTool ? (
              <button onClick={() => setActiveTool(null)} className="hover:bg-white/10 p-2 rounded-full transition-all active:scale-90">
                <ChevronLeft className="w-6 h-6" />
              </button>
            ) : (
              <div className="bg-[#25D366] p-2 rounded-xl shadow-inner">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
            )}
            <div>
               <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                {activeTool === 'settings' ? 'Profile Settings' : activeTool ? (TOOLS.find(t => t.id === activeTool)?.title || 'Support') : 'WhatsTools Pro'}
              </h1>
              <div className="flex items-center gap-1 opacity-80">
                <p className="text-[10px] font-semibold tracking-wider">PREMIUM SUITE</p>
                <div className="w-1 h-1 rounded-full bg-white/40 mx-1"></div>
                <div className="flex items-center gap-1 text-[10px] text-amber-300 font-bold">
                  <Coins className="w-3 h-3" />
                  {user.coins}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={toggleTheme} className="p-2 hover:bg-white/10 rounded-full transition-all active:scale-90">
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-yellow-400" />}
            </button>
            <button onClick={() => setActiveTool('settings')} className="p-2 hover:bg-white/10 rounded-full transition-all active:scale-90">
              <SettingsIcon className="w-5 h-5 opacity-80" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-10 scrollbar-hide">
        {!activeTool ? (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* Horizontal Status Bar */}
            <StatusTray />

            <div className="p-4 grid grid-cols-2 gap-4">
              {TOOLS.map((tool) => (
                <ToolCard 
                  key={tool.id} 
                  tool={tool} 
                  theme={theme}
                  onClick={() => setActiveTool(tool.id)} 
                />
              ))}
            </div>

            {/* Support Menu */}
            <div className="px-4 py-2">
               <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">Support & Assistance</h2>
               <div className={`rounded-3xl border overflow-hidden transition-colors ${theme === 'dark' ? 'bg-[#111111] border-gray-800' : 'bg-white border-gray-100'}`}>
                  {[
                    { id: 'help-center', icon: <HelpCircle className="w-5 h-5 text-blue-500" />, label: 'Help Center' },
                    { id: 'contact-us', icon: <Headphones className="w-5 h-5 text-green-500" />, label: 'Contact Us' },
                    { id: 'feedback', icon: <MessageSquareText className="w-5 h-5 text-orange-500" />, label: 'Customer Feedback' }
                  ].map((item, idx) => (
                    <button 
                      key={item.id}
                      onClick={() => setActiveTool(item.id as ToolType)}
                      className={`w-full flex items-center justify-between p-4 transition-colors ${idx !== 0 ? 'border-t dark:border-gray-800 border-gray-50' : ''} hover:bg-gray-50 dark:hover:bg-gray-800/50`}
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span className="text-sm font-bold opacity-80">{item.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </button>
                  ))}
               </div>
            </div>

            <div className="px-4 py-6">
              <button 
                onClick={() => setUser(null)}
                className={`w-full p-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all border ${theme === 'dark' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-red-50 border-red-100 text-red-600'}`}
              >
                <LogOut className="w-5 h-5" />
                Change Account
              </button>
            </div>
          </div>
        ) : (
          <div className="p-0 animate-in fade-in slide-in-from-right-4 duration-300 h-full">
            {renderTool()}
          </div>
        )}
      </main>

      {/* Footer */}
      {!activeTool && (
        <footer className={`p-6 text-center border-t transition-colors duration-300 ${theme === 'dark' ? 'bg-[#111111] border-gray-800' : 'bg-white border-gray-100'}`}>
          <div className="flex flex-col gap-1">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">
              Made with <span className="text-red-500">❤️</span> in Sri Lanka
            </p>
            <p className={`text-[10px] font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              Developed By <span className="text-whatsapp-green font-bold">Rush dewon</span>
            </p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
