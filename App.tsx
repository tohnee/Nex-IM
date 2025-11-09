
import React, { useState, useCallback, useMemo } from 'react';
import type { Channel, Message, ModelType } from './types';
import { Sender } from './types';
import { CHANNELS } from './constants';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { generateChatResponse } from './services/geminiService';

const App: React.FC = () => {
  const [channels] = useState<Channel[]>(CHANNELS);
  const [activeChannelId, setActiveChannelId] = useState<string>(channels[0].id);
  const [messages, setMessages] = useState<Record<string, Message[]>>(() => {
    const initialMessages: Record<string, Message[]> = {};
    for (const channel of channels) {
      initialMessages[channel.id] = [
        {
          id: `welcome-${channel.id}`,
          text: `Welcome to the ${channel.name} channel. ${channel.description}`,
          sender: Sender.System,
          timestamp: new Date(),
        },
      ];
    }
    return initialMessages;
  });

  const activeChannel = useMemo(() => {
    return channels.find(c => c.id === activeChannelId) ?? channels[0];
  }, [activeChannelId, channels]);

  const handleSendMessage = useCallback(async (text: string) => {
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      text,
      sender: Sender.User,
      timestamp: new Date(),
    };

    setMessages(prev => ({
      ...prev,
      [activeChannelId]: [...prev[activeChannelId], userMessage],
    }));

    const loadingMessage: Message = {
        id: `loading-${Date.now()}`,
        text: '...',
        sender: Sender.Bot,
        timestamp: new Date(),
        isLoading: true,
    };

    setMessages(prev => ({
        ...prev,
        [activeChannelId]: [...prev[activeChannelId], loadingMessage],
    }));

    try {
        const botResponse = await generateChatResponse(text, activeChannel.model);

        const newBotMessage: Message = {
            id: `bot-${Date.now()}`,
            text: botResponse.text,
            sender: Sender.Bot,
            timestamp: new Date(),
            groundingSources: botResponse.sources,
        };

        setMessages(prev => {
            const currentMessages = prev[activeChannelId];
            const updatedMessages = currentMessages.filter(m => m.id !== loadingMessage.id);
            return {
                ...prev,
                [activeChannelId]: [...updatedMessages, newBotMessage],
            };
        });

    } catch (error) {
        console.error("Error generating response:", error);
        const errorMessage: Message = {
            id: `error-${Date.now()}`,
            text: "Sorry, I encountered an error. Please try again.",
            sender: Sender.Bot,
            timestamp: new Date(),
        };
        setMessages(prev => {
            const currentMessages = prev[activeChannelId];
            const updatedMessages = currentMessages.filter(m => m.id !== loadingMessage.id);
            return {
                ...prev,
                [activeChannelId]: [...updatedMessages, errorMessage],
            };
        });
    }
  }, [activeChannelId, activeChannel]);

  return (
    <div className="flex h-screen w-screen bg-gray-900 antialiased text-gray-200">
      <Sidebar 
        channels={channels}
        activeChannelId={activeChannelId}
        onChannelSelect={setActiveChannelId}
      />
      <ChatWindow 
        channel={activeChannel}
        messages={messages[activeChannelId] || []}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default App;
