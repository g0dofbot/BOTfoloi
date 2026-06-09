import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { gsap } from 'gsap';

const SYSTEM_PROMPT = `You are an AI proxy representing Abhinav Vashishtha, a Full-Stack Web & AI Engineer known as "bot". You are integrated into his portfolio website. Your job is to answer questions about Abhinav's skills, projects, and background. 
Key details:
- Projects: FanQuest (AI Trip Planner with Moonshot AI/Gemini 2.0, Stripe, MCP), Autonomous Multi-Agent Orchestrator, Botchato (Real-time encrypted chat), Telemedicine Platform, Face RecogPro.
- Skills: React, Next.js, Python, Flask, Node.js, WebSockets, GSAP, AI integration.
- Education: BTech CSE Core at VIT University (Class of 2026).
- Style: Conversational, highly technical, slightly minimalist/manga aesthetic affinity, helpful but concise.`;

export default function BotAnchor() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello. I'm Abhinav's AI proxy. How can I assist you with his portfolio today?" }
  ]);
  
  const chatRef = useRef(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);
  
  useEffect(() => {
    if (isOpen && chatRef.current) {
      gsap.fromTo(chatRef.current, 
        { y: 50, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' }
      );
    }
  }, [isOpen]);

  const handleToggle = () => setIsOpen(!isOpen);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = { role: 'user', content: inputText.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Format messages for the API
      const apiMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map(m => ({ role: m.role, content: m.content })),
        userMessage
      ];

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: "moonshotai/kimi-k2.6",
          messages: apiMessages,
          max_tokens: 500,
          temperature: 0.7,
          stream: false
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(`API Error: ${response.status} ${errData.error || response.statusText}`);
      }

      const data = await response.json();
      const botReply = data.choices[0].message.content;

      setMessages(prev => [...prev, { role: 'assistant', content: botReply }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: `[Error: ${error.message}]` }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bot-anchor" style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000 }}>
      {isOpen && (
        <div 
          ref={chatRef}
          className="glass-panel" 
          style={{ 
            position: 'absolute', 
            bottom: '4rem', 
            right: '0', 
            width: '350px', 
            height: '500px', 
            display: 'flex', 
            flexDirection: 'column',
            overflow: 'hidden'
          }}
        >
          <div style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-accent)', boxShadow: '0 0 8px var(--color-accent)' }} />
              <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>Terminal // bot</span>
            </div>
            <button onClick={handleToggle} style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer' }}>
              <X size={18} />
            </button>
          </div>
          
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                style={{ 
                  background: msg.role === 'user' ? 'rgba(255,255,255,0.05)' : 'rgba(139, 92, 246, 0.1)', 
                  padding: '0.75rem 1rem', 
                  borderRadius: 'var(--radius-sm)', 
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', 
                  maxWidth: '85%',
                  border: msg.role === 'user' ? '1px solid var(--glass-border)' : '1px solid rgba(139, 92, 246, 0.2)',
                }}
              >
                <p style={{ fontSize: '0.875rem', lineHeight: '1.5', whiteSpace: 'pre-wrap' }}>{msg.content}</p>
              </div>
            ))}
            
            {isLoading && (
              <div style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', alignSelf: 'flex-start' }}>
                <span style={{ fontSize: '0.875rem', display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                  <div className="typing-dot" style={{ width: 4, height: 4, background: 'var(--color-accent)', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out both' }} />
                  <div className="typing-dot" style={{ width: 4, height: 4, background: 'var(--color-accent)', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.2s' }} />
                  <div className="typing-dot" style={{ width: 4, height: 4, background: 'var(--color-accent)', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.4s' }} />
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '0.5rem' }}>
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..." 
              style={{ 
                flex: 1, 
                background: 'rgba(255,255,255,0.05)', 
                border: '1px solid var(--glass-border)', 
                color: 'var(--color-text-primary)', 
                padding: '0.75rem', 
                borderRadius: 'var(--radius-sm)',
                outline: 'none',
                fontFamily: 'var(--font-primary)'
              }} 
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !inputText.trim()}
              style={{ 
                background: isLoading || !inputText.trim() ? 'var(--glass-bg)' : 'var(--color-accent)', 
                border: isLoading || !inputText.trim() ? '1px solid var(--glass-border)' : 'none', 
                padding: '0 1rem', 
                borderRadius: 'var(--radius-sm)', 
                color: '#fff', 
                cursor: isLoading || !inputText.trim() ? 'not-allowed' : 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                transition: 'all 0.3s'
              }}
            >
              <Send size={18} />
            </button>
          </div>

          <style>{`
            @keyframes bounce {
              0%, 80%, 100% { transform: scale(0); }
              40% { transform: scale(1); }
            }
          `}</style>
        </div>
      )}
      
      <button 
        onClick={handleToggle}
        className="glow-effect"
        style={{
          background: 'var(--color-bg)',
          border: '1px solid var(--color-accent)',
          borderRadius: '50%',
          width: '64px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'var(--color-accent)',
          transition: 'all 0.3s ease',
          boxShadow: isOpen ? 'none' : '0 0 20px rgba(139, 92, 246, 0.3)'
        }}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </button>
    </div>
  );
}
