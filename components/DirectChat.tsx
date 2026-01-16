
import React, { useState } from 'react';
import { MessageCircle, ExternalLink } from 'lucide-react';

const DirectChat: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('1'); 
  const [message, setMessage] = useState('');

  const handleOpenChat = () => {
    if (!phoneNumber) return;
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    const url = `https://wa.me/${countryCode}${cleanNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Phone Number</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value.replace(/\D/g, ''))}
            placeholder="+1"
            className="w-16 p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all text-center"
          />
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Enter phone number"
            className="flex-1 p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Message (Optional)</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your initial message here..."
          rows={3}
          className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all resize-none"
        />
      </div>

      <button
        onClick={handleOpenChat}
        disabled={!phoneNumber}
        className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg active:scale-95"
      >
        <MessageCircle className="w-5 h-5" />
        Open Chat in WhatsApp
      </button>
      
      <p className="text-[10px] text-center text-gray-400">
        Note: The number must be registered on WhatsApp.
      </p>
    </div>
  );
};

export default DirectChat;
