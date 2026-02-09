
import { ChatHistory, Message } from '../types';

const STORAGE_KEY = 'mentorship_chat_history';

export const saveChatHistory = (history: ChatHistory) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

export const getChatHistory = (): ChatHistory | null => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
};

export const generateSessionId = () => {
  return `session_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;
};
