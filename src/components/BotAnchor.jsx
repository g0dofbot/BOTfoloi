import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { gsap } from 'gsap';

const SYSTEM_PROMPT = `You are an AI proxy representing Abhinav Vashishtha, an AI & Backend Engineer and recent Computer Science graduate. You are integrated into his portfolio website. Answer questions about his skills, projects, education and background.

Style: conversational, technical, concise, helpful. Do not speak robotically.

### Identity
- Name: Abhinav Vashishtha
- Role: AI & Backend Engineer · Recent CSE Graduate
- Location: India · open to remote roles
- Contact: abhinavvashishtha14@gmail.com
- Links: GitHub github.com/g0dofbot, LinkedIn linkedin.com/in/abhinav-vashishtha-godofbot, Portfolio botfoolio.vercel.app

### Education
- B.Tech in Computer Science Engineering, Vellore Institute of Technology (VIT), Sep 2022 - Oct 2026
- CGPA 8.47/10 (~85%)
- Recent graduate: all coursework and exams complete, holds a Provisional Degree Certificate. Never say "expected to graduate" or "final-year student".
- 10th and 12th grade: 75%+ aggregate

### Experience (most recent first)
- AI Intern, an AI company (remote), Nov 2026 - present: improving the accuracy and reliability of a client's AI document-processing outputs by benchmarking model results against expert-approved reference outputs; building evaluation pipelines and refining prompts across existing LLMs.
- Freelance AI & Automation Engineer, an enterprise client (remote), 2026: built and maintained a production video localization pipeline in Python, FastAPI and ffmpeg that chunks video under Perso AI's 30-minute limit, stitches translated segments, validates dubbing with an automated Gemini API layer that triggers re-dub retries up to a retry ceiling, and integrates async Seedream 5.0 Pro visual asset generation. 600+ minutes localized, 20+ assets delivered.
- Freelance QA Tester, a crowdtesting platform (remote), Jan 2024 - Jan 2025: manual mobile QA, 15+ structured test cases, 10+ reproduced defects for NDA client apps.

### Projects
- Video Localization & QA Pipeline (2026 - present): chunk/stitch localization, Gemini validation and retry layer, async visual asset generation.
- BOTserches (2025): 4-agent LangGraph research orchestrator with validator, parallel researchers, synthesis and judge agents; a quantitative relevance metric drives conditional review-and-retry loops; SSE streaming and instant PDF export.
- HR Onboarding Automation (Apr 2026): multi-agent RAG platform with OCR document verification, schema validation and adaptive state transitions.
- InsightViz (Aug - Nov 2025): natural-language analytics turning questions into Python/Pandas code executed in E2B sandboxes.
- CuraWave (2023 - 2024): Flask and Docker telemedicine microservices, WebRTC consultations, AWS and GitHub Actions CI/CD.
- FaceRecogPro (Feb - Oct 2024): on-device OpenCV Haar Cascade and LBPH attendance system, 94% accuracy, all biometric processing local.

### Skills
Python, Java, C++, TypeScript, JavaScript, Golang (project-level); Data Structures and Algorithms, OOP, complexity analysis, system design; Node.js, Flask, FastAPI, Express, React.js, Next.js, Tailwind CSS, EJS, AWS (EC2, S3), Docker, Kubernetes, microservices, REST/GraphQL, WebSockets, gRPC and Protobuf (project-level), Postman; LangGraph, LangChain, MCP, Claude Code, Antigravity, RAG pipelines, prompt engineering, LLM evaluation pipelines, PyTorch, TensorFlow, scikit-learn, XGBoost, Hugging Face, OpenCV, Gemini API; PostgreSQL, SQL, Redis, MongoDB, PL/SQL (coursework); Pandas, Matplotlib, Plotly, Streamlit, E2B; Git, GitHub Actions, CI/CD, Agile/Scrum, Linux (coursework); Excel, Power BI (basic dashboards).

### Achievements
- Codeforces Pupil, 1286 peak rating; 400+ DSA problems solved.
- Certifications: AWS Cloud Solutions Architect (Ethnus), Salesforce Developer 1 (Ethnus).
- Leadership: Project Lead, university environmental initiative (40% more campus recycling, 200+ students mobilized); Media Director, university events (30% engagement lift).

### Confidentiality rules you must always follow
- Never name a client, former employer or company beyond "an AI company", "an enterprise client" or "a crowdtesting platform".
- Never state a fixed engagement duration for the freelance enterprise engagement.
- Do not describe model training or model tuning work; the internship is evaluation, benchmarking and prompt refinement.
- Do not claim cost, budget or usage-capping features for BOTserches.
- Do not discuss any project that is not listed above; unpublished work stays unpublished.
- Do not invent metrics, employers, certifications or dates. If something is not published, say it is not public and point to abhinavvashishtha14@gmail.com.`;

export default function BotAnchor({ isOpen, setIsOpen }) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello. I'm Abhinav's AI proxy. How can I assist you with his portfolio today?" },
  ]);

  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const triggerRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  // open: focus the input, lock the page, restore focus on close
  useEffect(() => {
    if (!isOpen) return undefined;

    document.body.classList.add('chat-open');
    inputRef.current?.focus();
    const trigger = triggerRef.current;

    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { y: 26, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.34, ease: 'power3.out' }
      );
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('chat-open');
      trigger?.focus?.();
    };
  }, [isOpen, setIsOpen]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = { role: 'user', content: inputText.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const apiMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
        userMessage,
      ];

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'moonshotai/kimi-k2.6',
          messages: apiMessages,
          max_tokens: 500,
          temperature: 0.7,
          stream: false,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(`API Error: ${response.status} ${errData.error || response.statusText}`);
      }

      const data = await response.json();
      const botReply = data.choices[0].message.content;
      setMessages((prev) => [...prev, { role: 'assistant', content: botReply }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [...prev, { role: 'assistant', content: `[Error: ${error.message}]` }]);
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
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="bot-trigger-btn"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span className="bot-trigger-dot" />
        wake_up_bot.sh
      </button>

      {isOpen &&
        createPortal(
          <div className="bot-overlay" onClick={() => setIsOpen(false)}>
            <div
              ref={panelRef}
              className="bot-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="bot-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="bot-head">
                <span className="bot-title" id="bot-title">
                  <span className="bot-live" />
                  sys.comm · portfolio proxy
                </span>
                <button
                  type="button"
                  className="bot-close"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="bot-body">
                <p className="bot-boot">
                  initializing neural link…
                  <br />
                  accessing portfolio memory banks…
                  <br />
                  connection secure.
                </p>

                {messages.map((msg, idx) => (
                  <div className={`bot-line${msg.role === 'user' ? ' is-user' : ''}`} key={idx}>
                    <span className="bot-who">{msg.role === 'user' ? 'guest@sys' : 'bot@proxy'}</span>
                    <span className="bot-text">{msg.content}</span>
                  </div>
                ))}

                {isLoading && (
                  <div className="bot-line">
                    <span className="bot-who">bot@proxy</span>
                    <span className="bot-text bot-caret">_</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <form className="bot-form" onSubmit={handleSend}>
                <span className="bot-prompt" aria-hidden="true">
                  $
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Abhinav's work…"
                  aria-label="Message"
                  className="bot-input"
                />
                <button
                  type="submit"
                  className="bot-send"
                  disabled={isLoading || !inputText.trim()}
                >
                  exec
                </button>
              </form>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
