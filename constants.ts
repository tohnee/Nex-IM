
import type { Channel } from './types';
import { ModelType } from './types';

export const CHANNELS: Channel[] = [
  {
    id: 'chat-bot',
    name: 'Gemini Assistant',
    description: 'Your friendly and fast AI companion for general questions and tasks.',
    model: ModelType.Flash,
    avatar: '⚡️',
  },
  {
    id: 'web-search',
    name: 'Web Navigator',
    description: 'Get up-to-date answers from the web for timely topics and recent events.',
    model: ModelType.FlashWithSearch,
    avatar: '🌐',
  },
  {
    id: 'pro-agent',
    name: 'Pro Agent',
    description: 'Tackle your most complex problems with advanced reasoning and analysis.',
    model: ModelType.ProWithThinking,
    avatar: '🧠',
  },
  {
    id: 'human-chat',
    name: 'John Doe',
    description: 'A placeholder for a human-to-human conversation.',
    model: ModelType.Flash,
    avatar: '🧑',
  },
];
