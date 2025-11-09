
import React from 'react';
import type { Message } from '../types';
import { Sender } from '../types';
import { UserIcon, BotIcon, SystemIcon, LinkIcon } from './Icons';

interface MessageProps {
  message: Message;
}

const LoadingIndicator: React.FC = () => (
    <div className="flex items-center justify-center space-x-1.5">
        <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
    </div>
);


const MessageComponent: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;
  const isBot = message.sender === Sender.Bot;
  const isSystem = message.sender === Sender.System;

  if (isSystem) {
    return (
      <div className="flex items-center justify-center text-center my-4">
        <SystemIcon className="w-4 h-4 mr-2 text-gray-500"/>
        <p className="text-xs text-gray-500 italic">{message.text}</p>
      </div>
    );
  }

  const avatar = isUser ? (
    <UserIcon className="w-8 h-8 rounded-full bg-gray-600 p-1.5 text-white" />
  ) : (
    <BotIcon className="w-8 h-8 rounded-full bg-indigo-600 p-1.5 text-white" />
  );

  return (
    <div className={`flex items-start gap-4 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className="flex-shrink-0">{avatar}</div>
      <div className={`flex flex-col max-w-xl ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-xl px-4 py-3 shadow-md ${
            isUser ? 'bg-indigo-600' : 'bg-gray-800'
          }`}
        >
          {message.isLoading ? <LoadingIndicator /> : <p className="text-sm whitespace-pre-wrap">{message.text}</p>}
        </div>

        {message.groundingSources && message.groundingSources.length > 0 && (
          <div className="mt-2 text-xs text-gray-400">
            <h4 className="font-bold mb-1">Sources:</h4>
            <ul className="space-y-1">
              {message.groundingSources.map((source, index) => (
                <li key={index}>
                  <a
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center hover:text-indigo-400 transition-colors"
                  >
                    <LinkIcon className="w-3 h-3 mr-1.5 flex-shrink-0" />
                    <span className="truncate">{source.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-xs text-gray-500 mt-1.5">{message.timestamp.toLocaleTimeString()}</p>
      </div>
    </div>
  );
};

export default MessageComponent;
