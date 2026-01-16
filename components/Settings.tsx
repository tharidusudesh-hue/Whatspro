
import React, { useState, useRef } from 'react';
import { Camera, Save, User, Mail, ChevronLeft, LogOut, UserRoundPen, ShieldCheck } from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsProps {
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
  onBack: () => void;
  onSignOut: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdateUser, onBack, onSignOut }) => {
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar);
  const [isSaved, setIsSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onUpdateUser({ ...user, name, avatar });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 pb-10">
      {/* Profile Pic Section */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative group">
          <div className="w-32 h-32 rounded-full border-4 border-whatsapp-green overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-xl">
            {avatar ? (
              <img src={avatar} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-900">
                <User className="w-16 h-16 text-gray-400" />
              </div>
            )}
          </div>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 right-0 p-3 bg-whatsapp-green text-white rounded-full shadow-lg border-4 border-white dark:border-black active:scale-90 transition-all"
          >
            <Camera className="w-5 h-5" />
          </button>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
        </div>
        <div className="text-center">
           <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Customize Profile</p>
           <div className="flex items-center gap-1 justify-center mt-1 text-[10px] text-green-500 font-bold">
              <ShieldCheck className="w-3 h-3" />
              Verified Account
           </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase ml-1 tracking-widest">Display Name</label>
          <div className="relative">
            <UserRoundPen className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-whatsapp-green" />
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full pl-12 pr-4 py-4 rounded-2xl border dark:bg-gray-900 dark:border-gray-800 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all font-medium"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase ml-1 tracking-widest">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="email" 
              disabled
              value={user.email}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border bg-gray-50 dark:bg-gray-800/50 dark:border-gray-800 text-gray-400 outline-none transition-all font-medium italic"
            />
          </div>
        </div>

        <div className="pt-2 space-y-3">
          <button 
            onClick={handleSave}
            className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95 ${isSaved ? 'bg-green-600 text-white' : 'bg-whatsapp-green text-white hover:bg-[#20bd5a]'}`}
          >
            {isSaved ? <Save className="w-5 h-5 animate-bounce" /> : <Save className="w-5 h-5" />}
            {isSaved ? 'Settings Saved!' : 'Update Profile'}
          </button>

          <div className="h-px w-full bg-gray-100 dark:bg-gray-800 my-4" />

          <button 
            onClick={onSignOut}
            className="w-full py-4 rounded-2xl font-bold text-red-500 bg-red-500/10 dark:bg-red-500/10 hover:bg-red-500/20 transition-all flex items-center justify-center gap-2 border border-red-500/10"
          >
            <LogOut className="w-5 h-5" />
            Switch / Change Account
          </button>

          <button 
            onClick={onBack}
            className="w-full py-4 rounded-2xl font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/50 hover:bg-gray-200 dark:hover:bg-gray-800 transition-all"
          >
            Close Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
