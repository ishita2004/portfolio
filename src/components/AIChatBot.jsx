import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Cpu, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Helper for typing effect simulator inside the message bubble
function TypingBubble({ text }) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(index));
      index++;
      if (index >= text.length) {
        clearInterval(interval);
      }
    }, 10); // Fast typing speed
    
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayedText}</span>;
}

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const { welcomeMessage, quickPrompts, responses, fallback } = portfolioData.chatbotKB;

  // Initialize with welcome message
  useEffect(() => {
    setMessages([
      { id: 1, sender: 'bot', text: welcomeMessage, isNew: false }
    ]);
  }, [welcomeMessage]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Simulated AI response parser
  const getBotResponse = (userInput) => {
    const cleanInput = userInput.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
    
    // Check keyword groups
    for (const item of responses) {
      if (item.keywords.some(keyword => cleanInput.includes(keyword))) {
        return item.response;
      }
    }
    return fallback;
  };

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate thinking and typing response
    setTimeout(() => {
      const responseText = getBotResponse(text);
      setIsTyping(false);
      
      const botMsg = { id: Date.now() + 1, sender: 'bot', text: responseText, isNew: true };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-neon-cyan via-neon-blue to-neon-purple text-slate-900 flex items-center justify-center shadow-lg cursor-pointer hover:shadow-[0_0_20px_rgba(0,242,254,0.5)] transition-all hover:scale-105 active:scale-95"
        layoutId="chatBubble"
      >
        {isOpen ? <X className="w-6 h-6 text-slate-900" /> : <MessageSquare className="w-6 h-6 text-slate-900 animate-pulse" />}
      </motion.button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[380px] h-[500px] rounded-2xl border border-slate-300 dark:border-slate-850 bg-white/95 dark:bg-dark-card/95 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-slate-900/80 p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan relative">
                  <Cpu className="w-4 h-4" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-900 animate-ping" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-900" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-200">Ishita's Core Assistant</h4>
                  <span className="text-[9px] font-mono text-slate-500">Local NLP Diagnostics Model v1.2</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-250">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages box list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
              {messages.map((msg) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div key={msg.id} className={`flex items-start gap-2.5 ${!isBot ? 'flex-row-reverse' : ''}`}>
                    {/* Icon */}
                    <div className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 text-xs border ${
                      isBot 
                        ? 'bg-neon-cyan/5 border-neon-cyan/20 text-neon-cyan' 
                        : 'bg-white/10 border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-350'
                    }`}>
                      {isBot ? <Cpu className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>

                    {/* Bubble */}
                    <div className={`p-3 rounded-lg text-xs leading-relaxed max-w-[75%] border ${
                      isBot
                        ? 'bg-slate-100/50 dark:bg-white/[0.01] border-slate-205 dark:border-slate-850 text-slate-700 dark:text-slate-300'
                        : 'bg-gradient-to-br from-neon-cyan/5 to-neon-blue/5 border-neon-cyan/20 text-slate-800 dark:text-slate-200 font-medium'
                    }`}>
                      {isBot && msg.isNew ? (
                        <TypingBubble text={msg.text} />
                      ) : (
                        <span>{msg.text}</span>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Bot thinking bubble indicator */}
              {isTyping && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-neon-cyan/5 border border-neon-cyan/20 text-neon-cyan flex items-center justify-center text-xs">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <div className="p-3 rounded-lg bg-slate-100/50 dark:bg-white/[0.01] border border-slate-205 dark:border-slate-850 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              {/* Quick Suggestions (only if bot is not typing) */}
              {!isTyping && (
                <div className="flex flex-wrap gap-2 pt-2 justify-start pl-9">
                  {quickPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(prompt.text)}
                      className="px-3 py-1.5 rounded-full border border-slate-250 dark:border-slate-850 hover:border-neon-cyan/35 bg-white/40 dark:bg-white/[0.01] hover:bg-neon-cyan/5 text-[10px] font-mono text-slate-600 dark:text-slate-400 hover:text-neon-cyan transition-all text-left cursor-pointer"
                    >
                      {prompt.text}
                    </button>
                  ))}
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 border-t border-slate-205 dark:border-slate-850/80 bg-slate-50/50 dark:bg-slate-900/20 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about skills, work, VIT B.Tech..."
                className="flex-1 bg-white/20 dark:bg-white/[0.01] border border-slate-300 dark:border-slate-850 rounded-lg px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-neon-cyan transition-colors"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-blue text-slate-900 disabled:opacity-40 transition-opacity hover:opacity-90 active:scale-95 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-slate-900" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
