
import React, { useState, useRef, useEffect } from 'react';
import { Footprints, MessageCircle, X, Camera, CameraOff } from 'lucide-react';

const WalkAndChat: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [opacity, setOpacity] = useState(0.4);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' }, 
        audio: false 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error(err);
      setError("Unable to access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    return () => stopCamera();
  }, [stream]);

  return (
    <div className="relative h-[600px] w-full bg-black rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
      {/* Camera Background */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay for "Chat Interface" */}
      <div 
        className="absolute inset-0 flex flex-col transition-opacity duration-300" 
        style={{ backgroundColor: `rgba(255, 255, 255, ${opacity})` }}
      >
        {/* Fake Chat Header */}
        <div className="p-4 flex items-center justify-between border-b border-gray-200/20 bg-white/30 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-whatsapp-green flex items-center justify-center text-white font-bold">JD</div>
            <div>
              <p className="font-bold text-gray-900 text-sm">John Doe</p>
              <p className="text-[10px] text-gray-600 font-medium">Online</p>
            </div>
          </div>
          <button onClick={stream ? stopCamera : startCamera} className="p-2 rounded-full bg-white/50 text-gray-700">
            {stream ? <CameraOff className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
          </button>
        </div>

        {/* Fake Chat Messages */}
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          <div className="max-w-[80%] bg-white/80 p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-gray-800 backdrop-blur-sm">
            Hey! I'm walking to the store right now.
          </div>
          <div className="max-w-[80%] ml-auto bg-whatsapp-green/80 p-3 rounded-2xl rounded-tr-none shadow-sm text-sm text-white backdrop-blur-sm">
            Be careful! Use the Walk & Chat mode to see the road.
          </div>
        </div>

        {/* Controls */}
        <div className="p-4 bg-white/40 backdrop-blur-md border-t border-gray-200/20 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-gray-600 uppercase">Transparency</span>
            <input 
              type="range" 
              min="0.1" 
              max="0.9" 
              step="0.05"
              value={opacity}
              onChange={(e) => setOpacity(parseFloat(e.target.value))}
              className="flex-1 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-whatsapp-green"
            />
          </div>
          <div className="flex gap-2">
            <div className="flex-1 bg-white/90 rounded-full px-4 py-2 text-sm text-gray-400 border border-gray-200">
              Type a message...
            </div>
            <button className="w-10 h-10 rounded-full bg-whatsapp-green text-white flex items-center justify-center shadow-lg">
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {!stream && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/80 text-white z-20 gap-4 p-8 text-center">
          <Footprints className="w-16 h-16 text-whatsapp-green animate-pulse" />
          <h2 className="text-xl font-bold">Safe Walk Mode</h2>
          <p className="text-sm text-gray-400">Activate your camera to see what's in front of you while you chat.</p>
          <button 
            onClick={startCamera}
            className="px-8 py-4 bg-whatsapp-green rounded-2xl font-bold shadow-xl active:scale-95 transition-all"
          >
            Enable Walk & Chat
          </button>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-900/90 text-white z-20 gap-4 p-8 text-center">
          <X className="w-12 h-12" />
          <p>{error}</p>
          <button 
            onClick={startCamera}
            className="px-6 py-2 bg-white/20 rounded-xl"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default WalkAndChat;
