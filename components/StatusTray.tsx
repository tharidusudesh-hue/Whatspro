
import React from 'react';
import { Plus } from 'lucide-react';

const DUMMY_STATUSES = [
  { id: 1, name: 'Rush', color: 'bg-green-400' },
  { id: 2, name: 'John', color: 'bg-blue-400' },
  { id: 3, name: 'Jane', color: 'bg-purple-400' },
  { id: 4, name: 'Dewon', color: 'bg-orange-400' },
  { id: 5, name: 'Milo', color: 'bg-pink-400' },
  { id: 6, name: 'Zack', color: 'bg-yellow-400' },
];

const StatusTray: React.FC = () => {
  return (
    <div className="flex gap-4 p-4 overflow-x-auto scrollbar-hide border-b dark:border-gray-800/50">
      {/* Friends */}
      {DUMMY_STATUSES.map(status => (
        <div key={status.id} className="flex flex-col items-center shrink-0">
          <div className="w-16 h-16 rounded-full p-[2px] border-2 border-whatsapp-green">
            <div className={`w-full h-full rounded-full ${status.color} border-2 border-white dark:border-black shadow-sm`}></div>
          </div>
          <span className="text-[10px] mt-1 font-bold text-gray-500">{status.name}</span>
        </div>
      ))}
    </div>
  );
};

export default StatusTray;
