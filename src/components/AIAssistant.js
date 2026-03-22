import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import './AIAssistant.css';

const QA_PAIRS = [
  { keywords: ['pricing', 'cost', 'much', 'price'], answer: "My services vary depending on the project scope, but generally start at $500. I'd need to know more about your needs to provide an accurate quote!" },
  { keywords: ['service', 'offer', 'do', 'skills'], answer: "I offer full-stack web development, UI/UX design, and custom AI integrations. What kind of project are you looking to build?" },
  { keywords: ['portfolio', 'work', 'example', 'projects'], answer: "You can check out my previous work in the Features and Services sections on this page, or I can email you a detailed portfolio." },
  { keywords: ['contact', 'email', 'hire', 'reach'], answer: "You can reach out through the contact form below, or email me directly at hello@example.com. I'd love to hear from you!" }
];

const DEFAULT_ANSWER = "That's a great question! I'm just a demo AI assistant for now. For detailed inquiries, please use the contact form on this page.";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi there! 👋 I'm the AI assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = inputVal.trim();
    setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
    setInputVal('');

    // Simulate AI thinking and responding
    setTimeout(() => {
      const lowerInput = userMsg.toLowerCase();
      let foundAnswer = DEFAULT_ANSWER;

      for (const qa of QA_PAIRS) {
        if (qa.keywords.some(kw => lowerInput.includes(kw))) {
          foundAnswer = qa.answer;
          break;
        }
      }

      setMessages(prev => [...prev, { text: foundAnswer, sender: 'bot' }]);
    }, 600);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="ai-chatbot-window"
          >
            {/* Header */}
            <div className="ai-header">
              <div className="ai-header-left">
                <div className="ai-avatar">
                  <Bot size={22} />
                </div>
                <div>
                  <h3 className="ai-title">AI Assistant</h3>
                  <p className="ai-status">
                    <span className="ai-status-dot"></span>
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="ai-close-btn"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="ai-messages">
              {messages.map((msg, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx}
                  className={`ai-msg-row ${msg.sender}`}
                >
                  <div className="ai-msg-content">
                    <div className="ai-msg-avatar">
                      {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </div>
                    <div className="ai-msg-bubble">
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="ai-input-area">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask me anything..."
                className="ai-input"
              />
              <button
                type="submit"
                disabled={!inputVal.trim()}
                className="ai-send-btn"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="ai-fab"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isOpen ? 'close' : 'open'}
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.15 }}
          >
            {isOpen ? <X size={24} /> : <MessageSquare size={24} className={isOpen ? '' : 'pulse-icon'} />}
          </motion.div>
        </AnimatePresence>
      </motion.button>
    </>
  );
}
