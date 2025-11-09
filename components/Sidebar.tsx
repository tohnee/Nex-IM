
import React from 'react';
import type { Channel } from '../types';
import { BotIcon } from './Icons';

interface SidebarProps {
  channels: Channel[];
  activeChannelId: string;
  onChannelSelect: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ channels, activeChannelId, onChannelSelect }) => {
  return (
    <div className="flex flex-col w-64 bg-gray-950 border-r border-gray-800">
      <div className="flex items-center justify-center h-16 border-b border-gray-800 flex-shrink-0">
        <BotIcon className="w-8 h-8 text-indigo-500" />
        <h1 className="text-xl font-bold ml-2">Nexus IM</h1>
      </div>
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {channels.map((channel) => (
          <button
            key={channel.id}
            onClick={() => onChannelSelect(channel.id)}
            className={`w-full flex items-center p-3 rounded-lg text-left transition-colors duration-200 ${
              activeChannelId === channel.id
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="text-2xl mr-3">{channel.avatar}</span>
            <div className="flex-1 overflow-hidden">
                <p className="font-semibold truncate">{channel.name}</p>
                <p className="text-xs opacity-70 truncate">{channel.description}</p>
            </div>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-800">
        <p className="text-xs text-gray-500">© 2024 Next-Gen IM Systems</p>
      </div>
    </div>
  );
};

export default Sidebar;
