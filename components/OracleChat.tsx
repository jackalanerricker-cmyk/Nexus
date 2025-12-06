import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Command } from 'lucide-react';
import { getMarketAnalysis } from '../services/geminiService';
import { ChatMessage, AnalysisType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export const OracleChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Nexus Terminal ready. Ask about our design protocols or project feasibility.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate "thinking" delay for realism
    await new Promise(r => setTimeout(r, 800));

    const responseText = await getMarketAnalysis(userMsg.text, AnalysisType.PROJECT_SCOPE);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="w-full h-full flex flex-col bg-zinc-900/80 border border-white/5 rounded-xl overflow-hidden shadow-2xl hover-trigger">
      {/* Header */}
      <div className="h-12 px-6 border-b border-white/5 flex items-center justify-between bg-black/40">
        <div className="flex items-center gap-3 opacity-60">
          <Command size={14} />
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Interactive Briefing</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
          <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
        </div>
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth"
      >
        <AnimatePresence mode="popLayout">
          {messages.map((msg) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id} 
              className={`flex flex-col gap-2 max-w-[90%] ${msg.role === 'user' ? 'ml-auto items-end' : 'items-start'}`}
            >
               <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider mb-1">
                {msg.role === 'user' ? 'User' : 'System'}
              </span>
              
              <div className={`
                p-4 text-sm leading-relaxed font-light
                ${msg.role === 'user' 
                  ? 'bg-white/10 text-white rounded-2xl rounded-tr-sm' 
                  : 'text-zinc-300 border-l border-zinc-700 pl-4'}
              `}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-zinc-500 text-xs ml-4 mt-4 font-mono">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span>PROCESSING REQUEST...</span>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-white/5 bg-black/20">
        <div className="flex gap-4 items-center bg-zinc-900/50 rounded-full px-2 border border-white/5 focus-within:border-white/20 transition-colors">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your vision here..."
            className="flex-1 bg-transparent text-white placeholder-zinc-600 text-sm px-4 py-3 focus:outline-none font-light"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};