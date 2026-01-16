
import React, { useState } from 'react';
import { QrCode, Download, Share2, Copy, Check } from 'lucide-react';

const QRGenerator: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('94'); // Default to Sri Lanka
  const [message, setMessage] = useState('');
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const generateQR = () => {
    if (!phoneNumber) return;
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    const waUrl = `https://wa.me/${countryCode}${cleanNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
    // Using QR Server API
    const size = '300x300';
    const finalUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}&data=${encodeURIComponent(waUrl)}`;
    setQrUrl(finalUrl);
  };

  const handleCopy = () => {
    if (!phoneNumber) return;
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    const waUrl = `https://wa.me/${countryCode}${cleanNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
    navigator.clipboard.writeText(waUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Country Code & Phone</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value.replace(/\D/g, ''))}
              placeholder="94"
              className="w-16 p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-center font-bold"
            />
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter phone number"
              className="flex-1 p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Pre-filled Message (Optional)</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hi, I'd like to chat!"
            rows={2}
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none text-sm"
          />
        </div>

        <button
          onClick={generateQR}
          disabled={!phoneNumber}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-md active:scale-95"
        >
          <QrCode className="w-5 h-5" />
          Generate WhatsApp QR
        </button>
      </div>

      {qrUrl && (
        <div className="mt-6 flex flex-col items-center gap-4 animate-in zoom-in duration-300">
          <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <img src={qrUrl} alt="WhatsApp QR Code" className="w-48 h-48" />
          </div>
          
          <div className="flex gap-2 w-full">
            <button
              onClick={handleCopy}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${copied ? 'bg-green-500 text-white' : 'bg-gray-900 text-white'}`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied Link' : 'Copy Link'}
            </button>
            <a
              href={qrUrl}
              download="whatsapp_qr.png"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all"
            >
              <Download className="w-5 h-5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRGenerator;
