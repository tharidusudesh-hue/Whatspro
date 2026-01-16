
import React, { useState } from 'react';
import { Mail, Lock, UserPlus } from 'lucide-react';

interface SignupProps {
  onSignup: (user: { email: string }) => void;
  onToggle: () => void;
}

const Signup: React.FC<SignupProps> = ({ onSignup, onToggle }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password && password === confirmPassword) {
      onSignup({ email });
    } else if (password !== confirmPassword) {
      alert("Passwords do not match!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-[#f0f2f5] items-center justify-center p-6 text-gray-900 relative overflow-hidden">
      {/* Live Background Animation */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <ul className="bubbles">
          <li></li><li></li><li></li><li></li><li></li>
          <li></li><li></li><li></li><li></li><li></li>
        </ul>
      </div>

      <style>{`
        .bubbles {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          transform: translateZ(0);
        }
        .bubbles li {
          position: absolute;
          list-style: none;
          display: block;
          width: 40px;
          height: 40px;
          background-color: rgba(37, 211, 102, 0.15);
          bottom: -160px;
          animation: bubble_float 25s linear infinite;
          border-radius: 50%;
        }
        .bubbles li:nth-child(1) { left: 25%; width: 80px; height: 80px; animation-delay: 0s; }
        .bubbles li:nth-child(2) { left: 10%; width: 20px; height: 20px; animation-delay: 2s; animation-duration: 12s; }
        .bubbles li:nth-child(3) { left: 70%; width: 20px; height: 20px; animation-delay: 4s; }
        .bubbles li:nth-child(4) { left: 40%; width: 60px; height: 60px; animation-delay: 0s; animation-duration: 18s; }
        .bubbles li:nth-child(5) { left: 65%; width: 20px; height: 20px; animation-delay: 0s; }
        .bubbles li:nth-child(6) { left: 75%; width: 110px; height: 110px; animation-delay: 3s; }
        .bubbles li:nth-child(7) { left: 35%; width: 150px; height: 150px; animation-delay: 7s; }
        .bubbles li:nth-child(8) { left: 50%; width: 25px; height: 25px; animation-delay: 15s; animation-duration: 45s; }
        .bubbles li:nth-child(9) { left: 20%; width: 15px; height: 15px; animation-delay: 2s; animation-duration: 35s; }
        .bubbles li:nth-child(10) { left: 85%; width: 150px; height: 150px; animation-delay: 0s; animation-duration: 11s; }

        @keyframes bubble_float {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; border-radius: 50%; }
          100% { transform: translateY(-1000px) rotate(720deg); opacity: 0; border-radius: 50%; }
        }
      `}</style>

      <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 z-10 bg-white/40 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/50 shadow-2xl">
        <div className="text-center space-y-3">
          <div className="inline-flex p-1 rounded-full bg-gradient-to-tr from-green-500 via-emerald-500 to-teal-400 shadow-xl shadow-green-500/30 mb-2">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center border-2 border-white/50">
              <span className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-green-500 to-emerald-600">
                RD
              </span>
            </div>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Join Pro Suite</h1>
          <p className="text-gray-500 font-medium">Create your free account today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase px-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all bg-white/80"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase px-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all bg-white/80"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase px-1">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-whatsapp-green outline-none transition-all bg-white/80"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
          >
            <UserPlus className="w-5 h-5" />
            Create Account
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            Already have an account?{' '}
            <button onClick={onToggle} className="text-whatsapp-teal-bg font-bold hover:underline">
              Sign In
            </button>
          </p>
        </div>
      </div>
      
      <div className="mt-12 text-center opacity-40 z-10">
        <p className="text-[10px] uppercase font-bold tracking-widest">Designed by Rush dewon</p>
      </div>
    </div>
  );
};

export default Signup;
