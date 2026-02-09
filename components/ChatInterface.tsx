
import React, { useState, useEffect, useRef } from 'react';
import { Message, Role } from '../types';
import { sendToWebhook } from '../services/api';
import { saveChatHistory, getChatHistory, generateSessionId } from '../utils/storage';
import { INITIAL_MESSAGE, WEBHOOK_URL } from '../constants';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const history = getChatHistory();
    if (history && history.messages.length > 0) {
      setMessages(history.messages);
      setSessionId(history.sessionId);
    } else {
      initChat();
    }
  }, []);

  const initChat = () => {
    const newSessionId = generateSessionId();
    const initial: Message = {
      id: '1',
      role: 'mentor',
      text: INITIAL_MESSAGE,
      timestamp: Date.now(),
    };
    setMessages([initial]);
    setSessionId(newSessionId);
    saveChatHistory({ messages: [initial], sessionId: newSessionId });
    setErrorStatus(null);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputText.trim() || isTyping) return;

    setErrorStatus(null);
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const responseText = await sendToWebhook(userMessage.text, sessionId);
      const mentorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'mentor',
        text: responseText,
        timestamp: Date.now(),
      };
      const finalMessages = [...messages, userMessage, mentorMessage];
      setMessages(finalMessages);
      saveChatHistory({ messages: finalMessages, sessionId });
    } catch (error: any) {
      setErrorStatus(error.message);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'mentor',
        text: `❌ Connection Error: ${error.message}`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[650px] bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden relative group transition-all duration-500 hover:border-white/20">
      {/* Header */}
      <div className="p-5 border-b border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${errorStatus ? 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.4)]' : 'bg-[#ccff00] animate-pulse shadow-[0_0_12px_rgba(204,255,0,0.4)]'}`} />
          <div>
            <span className="text-xs font-black text-white tracking-widest uppercase block">Live Mentor</span>
            <span className="text-[10px] text-gray-400 font-mono tracking-tighter">ID: {sessionId.slice(-10).toUpperCase()}</span>
          </div>
        </div>
        <button 
          onClick={() => window.confirm('Reset this session?') && initChat()}
          className="p-2.5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all"
          title="Reset Chat"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-transparent to-black/20">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-3 duration-500`}>
            <div className={`max-w-[85%] ${msg.role === 'user' ? 'order-1' : 'order-2'}`}>
              <div className={`px-5 py-4 rounded-3xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-tr-none shadow-xl shadow-purple-900/20' 
                  : msg.text.includes('❌')
                    ? 'bg-red-500/10 text-red-400 border border-red-500/20 rounded-tl-none'
                    : 'bg-white/10 text-gray-200 border border-white/10 rounded-tl-none backdrop-blur-xl'
              }`}>
                {msg.text}
              </div>
              <div className={`text-[10px] mt-2 text-gray-500 font-medium ${msg.role === 'user' ? 'text-right mr-2' : 'text-left ml-2'}`}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-in fade-in duration-300">
            <div className="bg-white/5 border border-white/10 px-5 py-4 rounded-3xl rounded-tl-none flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Analyzing goals...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 bg-white/5 border-t border-white/5 backdrop-blur-2xl">
        <div className="relative group">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            disabled={isTyping}
            placeholder="Talk to your mentor..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none min-h-[60px]"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!inputText.trim() || isTyping}
            className={`absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-xl transition-all duration-300 ${
              !inputText.trim() || isTyping 
                ? 'bg-gray-800 text-gray-600' 
                : 'bg-[#ccff00] text-black hover:scale-110 active:scale-95 shadow-lg shadow-[#ccff00]/20'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
        
        {errorStatus && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl animate-in slide-in-from-top-2 duration-300">
            <h5 className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-2 flex items-center">
              <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/></svg>
              Connection Guide
            </h5>
            <ul className="text-[10px] text-gray-400 space-y-1 font-medium">
              <li className="flex items-center text-red-300/80">• Open your n8n Webhook Node</li>
              <li>• Click <strong className="text-white">Options</strong> → <strong className="text-white">Add Option</strong></li>
              <li>• Select <strong className="text-white">Respond to CORS</strong> and check it</li>
              <li>• Use the <strong className="text-white">Production URL</strong> (not Test URL)</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;
