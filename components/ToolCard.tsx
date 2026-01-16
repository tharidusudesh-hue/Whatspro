
import React from 'react';
import { Tool } from '../types';

interface ToolCardProps {
  tool: Tool;
  theme: 'light' | 'dark';
  onClick: () => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, theme, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-5 rounded-[2rem] border transition-all text-center group active:scale-95 shadow-sm hover:shadow-xl ${
        theme === 'dark' 
        ? 'bg-[#111111] border-gray-800 hover:border-whatsapp-green/40' 
        : 'bg-white border-gray-100 hover:border-whatsapp-green/30'
      }`}
    >
      <div className={`p-4 rounded-3xl transition-all duration-300 mb-3 ${
        theme === 'dark' 
        ? 'bg-gray-900 group-hover:bg-whatsapp-green group-hover:text-white' 
        : 'bg-gray-50 group-hover:bg-whatsapp-green group-hover:text-white'
      } text-whatsapp-green`}>
        {tool.icon}
      </div>
      <h3 className={`font-bold text-sm mb-1 ${theme === 'dark' ? 'text-gray-100' : 'text-gray-800'}`}>
        {tool.title}
      </h3>
      <p className="text-[9px] text-gray-400 font-medium leading-tight line-clamp-2 px-2">
        {tool.description}
      </p>
    </button>
  );
};

export default ToolCard;
