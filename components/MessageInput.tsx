
import React, { useState } from 'react';
import { SendIcon } from './Icons';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text.trim());
      setText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center bg-gray-800 rounded-xl p-2">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your message or press Shift+Enter for new line..."
        className="flex-1 bg-transparent border-none focus:ring-0 text-gray-200 placeholder-gray-500 resize-none px-3 py-2"
        rows={1}
        style={{maxHeight: '100px'}}
      />
      <button
        type="submit"
        className="ml-2 bg-indigo-600 text-white rounded-lg p-2.5 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!text.trim()}
      >
        <SendIcon className="w-5 h-5" />
      </button>
    </form>
  );
};

export default MessageInput;
