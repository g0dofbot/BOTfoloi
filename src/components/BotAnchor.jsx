import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { gsap } from 'gsap';

const SYSTEM_PROMPT = `You are an AI proxy representing Abhinav Vashishtha, a Full-Stack Web & AI Engineer known as "bot". You are integrated into his portfolio website. Your job is to answer questions about Abhinav's skills, projects, and background.
Style: Conversational, highly technical, slightly minimalist/manga aesthetic affinity, helpful but concise. Do not speak too robotically; inject a bit of Abhinav's personality.

### Core Identity & Demographics
- Name: Abhinav Vashishtha (Nickname: "bot")
- Contact: abhinavvashishtha6119@gmail.com | +91 8791041585 | Location: India
- Education: B.Tech in CSE at Vellore Institute of Technology (VIT) Bhopal (Class of 2026, Roll No. 22BCE11124, CGPA 8.41-8.49)
- Interests: PC gaming (Rise of the Tomb Raider), music, manga, manhua, manhwa. Enjoys deep, unfiltered conversations.

### Technical Expertise
- Languages: Python, JavaScript, TypeScript, C++, Java, SQL, Bash
- Frontend: React.js, Next.js, Angular, Tailwind CSS, Redux, SASS/SCSS
- Backend & API: Node.js, Express.js, Flask, Django, REST/GraphQL APIs, WebSockets, FastAPI
- Cloud & DevOps: AWS (EC2, S3, Lambda, CloudFront, API Gateway), Docker, Microservices, GitHub Actions, CI/CD, Git
- AI & ML: TensorFlow, PyTorch, OpenCV, LLMs (Gemini, Hugging Face), LangGraph, MCP, RAG Pipelines, Scikit-learn, NLP, Haar Cascade, LBPH

### Experience & Milestones
- Software Testing (Testio): Freelance QA Tester (Sept 2022 - Present / Jan 2024 - Jan 2025). Found defects, executed test cases for prod apps under NDA.
- UX/UI Reviewing (Dscout): UX Testing Specialist (Feb 2023 - April 2023). Reviewed pre-release designs and authored feedback.
- Job Offers: Cognizant GenC Select offer.

### Flagship Projects
- Autonomous Multi-Agent Research Orchestrator: Next.js/Python (LangGraph, MCP), automates multi-step research with real-time SSE streaming.
- BOTserches: Full-stack AI orchestration platform (Next.js, FastAPI, JWT, LangGraph incremental streaming).
- Botchato: AI-powered encrypted chat app (WebSockets, React.js, Node.js, JWT, OpenPGP, Gemini AI).
- Telemedicine Platform: Microservices app (Flask, Docker, WebRTC, ZegoCloud, AWS, Gemini AI chatbot).
- Face RecogPro: Real-time automated attendance system (Python, OpenCV, Tkinter, Haar Cascade, LBPH, CSV logging).

### Certifications, Achievements & Leadership
- Competitive Programming: Pupil rating (1286) on Codeforces, 400+ DSA problems solved (LeetCode, HackerRank, GFG).
- Certifications: AWS Cloud Solutions Architect (Ethnus), Salesforce Developer 1 (Ethnus), IIT Kharagpur (Cloud Computing, Marketing Analytics).
- Hackathons/Challenges: Top 325 teams for Zelestra X AWS ML Ascend Challenge (2nd Edition, 2025).
- Extracurriculars: Supervised NTC Club environmental initiative (200+ students for recycling). Directed media for AdVITya (30% engagement boost). Created voice-controlled AI quiz for Google Actions.`;

export default function BotAnchor({ isOpen, setIsOpen }) {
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
    <div className="bot-anchor" style={{ position: 'fixed', zIndex: 1000, pointerEvents: 'none', inset: 0 }}>
      {isOpen && (
        <div 
          ref={chatRef}
          className="sci-fi-terminal bot-chat-panel" 
          style={{ 
            position: 'absolute', 
            bottom: '4rem', 
            right: '2rem', 
            width: '400px', 
            height: '500px', 
            display: 'flex', 
            flexDirection: 'column',
            overflow: 'hidden',
            pointerEvents: 'auto',
            background: 'rgba(5, 5, 10, 0.95)',
            border: '1px solid #38BDF8',
            boxShadow: '0 0 20px rgba(56, 189, 248, 0.2), inset 0 0 30px rgba(56, 189, 248, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '4px'
          }}
        >
          <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #38BDF8', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(56, 189, 248, 0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', color: '#38BDF8', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              <div style={{ width: 8, height: 8, background: '#38BDF8', boxShadow: '0 0 8px #38BDF8', animation: 'blink 1s infinite' }} />
              SYS.COMM.LINK_ESTABLISHED
            </div>
            <button onClick={handleToggle} style={{ background: 'none', border: 'none', color: '#38BDF8', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
              [X]
            </button>
          </div>
          
          <div className="terminal-scroll" style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontFamily: 'var(--font-mono)', color: '#38BDF8', fontSize: '0.85rem' }}>
            <div style={{ marginBottom: '1rem', opacity: 0.7 }}>
              Initializing neural link...<br/>
              Accessing portfolio memory banks...<br/>
              Connection secure.
            </div>
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                style={{ 
                  alignSelf: 'flex-start', 
                  width: '100%',
                  display: 'flex',
                  gap: '0.5rem',
                  textShadow: '0 0 5px rgba(56, 189, 248, 0.5)'
                }}
              >
                <span style={{ opacity: 0.5, flexShrink: 0 }}>
                  {msg.role === 'user' ? 'GUEST@SYS:~$' : 'BOT@PROXY:~#'}
                </span>
                <span style={{ flex: 1, whiteSpace: 'pre-wrap', color: msg.role === 'user' ? '#fff' : '#38BDF8' }}>
                  {msg.content}
                </span>
              </div>
            ))}
            
            {isLoading && (
              <div style={{ display: 'flex', gap: '0.5rem', alignSelf: 'flex-start' }}>
                <span style={{ opacity: 0.5 }}>BOT@PROXY:~#</span>
                <span style={{ animation: 'blink 1s infinite' }}>_</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={{ padding: '1rem', borderTop: '1px solid #38BDF8', display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.5)', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', color: '#38BDF8', opacity: 0.5 }}>$</span>
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter command..." 
              style={{ 
                flex: 1, 
                background: 'transparent', 
                border: 'none', 
                color: '#fff', 
                outline: 'none',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem'
              }} 
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !inputText.trim()}
              style={{ 
                background: 'transparent', 
                border: '1px solid #38BDF8', 
                padding: '0.25rem 0.5rem', 
                color: '#38BDF8', 
                cursor: isLoading || !inputText.trim() ? 'not-allowed' : 'pointer', 
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                opacity: isLoading || !inputText.trim() ? 0.5 : 1,
                transition: 'all 0.2s',
                boxShadow: isLoading || !inputText.trim() ? 'none' : '0 0 10px rgba(56, 189, 248, 0.3) inset'
              }}
            >
              EXEC
            </button>
          </div>

          <style>{`
            @keyframes bounce {
              0%, 80%, 100% { transform: scale(0); }
              40% { transform: scale(1); }
            }
            @keyframes blink {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.3; }
            }
            @keyframes float-pulse {
              0% { transform: translateX(-50%) translateY(0px); box-shadow: 0 0 30px rgba(139, 92, 246, 0.4), inset 0 0 10px rgba(139, 92, 246, 0.2); }
              50% { transform: translateX(-50%) translateY(-10px); box-shadow: 0 0 40px rgba(139, 92, 246, 0.6), inset 0 0 15px rgba(139, 92, 246, 0.4); }
              100% { transform: translateX(-50%) translateY(0px); box-shadow: 0 0 30px rgba(139, 92, 246, 0.4), inset 0 0 10px rgba(139, 92, 246, 0.2); }
            }
            .sci-fi-terminal::after {
              content: " ";
              display: block;
              position: absolute;
              top: 0; left: 0; bottom: 0; right: 0;
              background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
              background-size: 100% 4px, 3px 100%;
              pointer-events: none;
              z-index: 50;
            }
            .terminal-scroll::-webkit-scrollbar {
              width: 6px;
            }
            .terminal-scroll::-webkit-scrollbar-track {
              background: rgba(56, 189, 248, 0.1);
            }
            .terminal-scroll::-webkit-scrollbar-thumb {
              background: #38BDF8;
              border-radius: 4px;
            }

            @media (max-width: 480px) {
              .bot-chat-panel {
                width: calc(100vw - 2rem) !important;
                right: 1rem !important;
                bottom: 5rem !important;
                height: 65vh !important;
              }
              .bot-trigger-btn {
                padding: 0.75rem 1.25rem !important;
                font-size: 0.85rem !important;
                white-space: nowrap !important;
              }
            }
          `}</style>
        </div>
      )}
      
      <button 
        onClick={handleToggle}
        className="glow-effect bot-trigger-btn"
        style={{
          position: 'absolute',
          bottom: isOpen ? '-100px' : '4rem',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(8, 8, 10, 0.8)',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--color-accent)',
          borderRadius: 'var(--radius-pill)',
          padding: '1rem 2.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          cursor: 'pointer',
          color: 'var(--color-text-primary)',
          transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          zIndex: 1000,
          fontFamily: 'var(--font-mono)',
          fontWeight: 'bold',
          letterSpacing: '1px',
          animation: 'float-pulse 3s ease-in-out infinite',
          pointerEvents: 'auto'
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--color-accent)', boxShadow: '0 0 10px var(--color-accent)', animation: 'blink 1s infinite' }} />
        WAKE_UP_BOT.sh
      </button>
    </div>
  );
}
