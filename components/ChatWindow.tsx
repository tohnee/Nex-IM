
import React, { useRef, useEffect } from 'react';
import type { Channel, Message } from '../types';
import MessageComponent from './Message';
import MessageInput from './MessageInput';

interface ChatWindowProps {
  channel: Channel;
  messages: Message[];
  onSendMessage: (text: string) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ channel, messages, onSendMessage }) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="flex flex-col flex-1 h-screen">
            <header className="flex items-center h-16 bg-gray-900 border-b border-gray-800 px-6 flex-shrink-0">
                <div className="text-2xl mr-4">{channel.avatar}</div>
                <div>
                    <h2 className="text-lg font-bold">{channel.name}</h2>
                    <p className="text-sm text-gray-400">AI-Powered Conversation</p>
                </div>
            </header>
            <main className="flex-1 overflow-y-auto p-6">
                <div className="space-y-6">
                    {messages.map((msg) => (
                        <MessageComponent key={msg.id} message={msg} />
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </main>
            <footer className="p-6 bg-gray-900 border-t border-gray-800">
                <MessageInput onSendMessage={onSendMessage} />
            </footer>
        </div>
    );
};

export default ChatWindow;
