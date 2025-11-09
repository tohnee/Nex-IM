
export enum Sender {
  User = 'user',
  Bot = 'bot',
  System = 'system',
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
  groundingSources?: GroundingSource[];
  isLoading?: boolean;
}

export enum ModelType {
    Flash = 'gemini-2.5-flash',
    ProWithThinking = 'gemini-2.5-pro-thinking',
    FlashWithSearch = 'gemini-2.5-flash-search'
}

export interface Channel {
  id: string;
  name: string;
  description: string;
  model: ModelType;
  avatar: string; // Emoji
}
