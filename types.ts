
export type Role = 'user' | 'mentor';

export interface Message {
  id: string;
  role: Role;
  text: string;
  timestamp: number;
}

export interface ChatHistory {
  messages: Message[];
  sessionId: string;
}

export interface WebhookResponse {
  reply: string;
}
