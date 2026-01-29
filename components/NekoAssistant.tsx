import React, { useState, useEffect, useRef } from 'react';
import { sendMessageToNeko } from '../services/geminiService';
import { ChatMessage } from '../types';
import { MessageCircle, X, Send, Sparkles, Zap } from 'lucide-react';

const NekoAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'init', role: 'model', text: 'Hello visitor-san! I am Neko-chan. Ask me anything about the blog nya~' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      let fullResponse = "";
      const modelMsgId = (Date.now() + 1).toString();
      
      setMessages(prev => [...prev, { id: modelMsgId, role: 'model', text: '', isThinking: true }]);

      const stream = sendMessageToNeko(userMsg.text);

      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => 
          prev.map(msg => 
            msg.id === modelMsgId 
              ? { ...msg, text: fullResponse, isThinking: false } 
              : msg
          )
        );
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className={`
          mb-4 w-80 md:w-96 bg-white border-4 border-ink shadow-comic
          flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right
          animate-float rounded-tr-3xl rounded-tl-3xl rounded-bl-3xl rounded-br-none
        `} style={{ height: '520px' }}>
          
          {/* Header - Comic Strip Style */}
          <div className="bg-neko-400 p-3 flex items-center justify-between border-b-4 border-ink relative overflow-hidden">
             {/* Stripes pattern overlay */}
            <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,#fff,#fff_10px,transparent_10px,transparent_20px)]"></div>
            
            <div className="flex items-center space-x-3 z-10">
              <div className="relative">
                <div className="w-12 h-12 bg-white flex items-center justify-center overflow-hidden border-2 border-ink shadow-comic-sm">
                   <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=NekoChan&eyebrows=defaultNatural&eyes=happy&mouth=smile&top=longHairStraight&hairColor=pink" alt="Neko Avatar" className="w-full h-full" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-ink animate-pulse"></div>
              </div>
              <div className="flex flex-col text-white">
                <span className="font-black text-xl tracking-wide text-stroke">Neko-chan</span>
                <span className="text-xs font-bold bg-ink text-white px-2 py-0.5 -rotate-2 inline-block w-fit">AI Assistant</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 bg-white text-ink border-2 border-ink hover:bg-gray-100 transition-colors z-10 shadow-comic-sm active:translate-y-0.5 active:shadow-none"
            >
              <X size={20} strokeWidth={3} />
            </button>
          </div>

          {/* Messages Area - Grid Background */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white bg-grid-pattern">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="text-[10px] text-ink mb-1 font-black uppercase px-1">
                  {msg.role === 'user' ? 'You' : 'Neko-chan'}
                </div>
                <div 
                  className={`
                    max-w-[85%] p-4 text-sm font-bold leading-relaxed relative
                    ${msg.role === 'user' 
                      ? 'bg-ink text-white rounded-2xl rounded-tr-none shadow-comic-sm' 
                      : 'bg-white text-ink border-2 border-ink rounded-2xl rounded-tl-none shadow-comic-sm'}
                  `}
                >
                  {msg.text}
                  {msg.isThinking && (
                    <span className="inline-block w-2 h-2 bg-neko-400 rounded-full animate-bounce ml-1"></span>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-neko-50 border-t-4 border-ink">
            <div className="relative flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Say something..."
                className="w-full pl-4 pr-4 py-3 bg-white border-2 border-ink focus:outline-none focus:ring-2 focus:ring-neko-300 text-sm font-bold text-ink placeholder-gray-400 shadow-comic-sm transition-all"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className={`
                  p-3 border-2 border-ink shadow-comic-sm active:translate-y-0.5 active:shadow-none
                  ${input.trim() && !isLoading 
                    ? 'bg-neko-400 text-white hover:bg-neko-500' 
                    : 'bg-gray-200 text-gray-400'}
                  transition-all duration-200
                `}
              >
                <Send size={18} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center w-16 h-16 bg-neko-500 text-white border-4 border-ink shadow-comic hover:shadow-comic-lg hover:-translate-y-1 hover:-translate-x-1 transition-all duration-200"
        >
          {/* Halftone pattern overlay on button */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[length:4px_4px]"></div>
          
          <MessageCircle size={32} strokeWidth={2.5} className="relative z-10 group-hover:rotate-12 transition-transform" />
          
          {/* Notification Dot */}
          <span className="absolute -top-3 -right-3 w-6 h-6 bg-yellow-400 border-2 border-ink flex items-center justify-center z-20">
            <Sparkles size={12} className="text-ink" />
          </span>

          {/* Speech Bubble Tooltip */}
          <div className="absolute right-20 bottom-2 bg-white text-ink px-4 py-2 border-2 border-ink shadow-comic-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            <span className="font-black text-sm uppercase">Chat!</span>
             {/* Triangle pointer */}
            <div className="absolute top-1/2 -right-2.5 w-4 h-4 bg-white border-t-2 border-r-2 border-ink transform rotate-45 -translate-y-1/2"></div>
          </div>
        </button>
      )}
    </div>
  );
};

export default NekoAssistant;