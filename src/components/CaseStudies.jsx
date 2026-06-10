import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, ExternalLink, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Autonomous Multi-Agent Orchestrator',
    tech: ['Next.js', 'Python', 'LangGraph', 'MCP', 'SSE'],
    desc: 'Engineered a platform that automates multi-step research tasks using multi-agent workflows and real-time SSE streaming.',
    demoLink: 'https://botserches.vercel.app/',
    codeLink: 'https://github.com/g0dofbot/BOTserches'
  },
  {
    id: 2,
    title: 'Botchato',
    tech: ['WebSockets', 'JWT', 'OpenPGP', 'Gemini AI'],
    desc: 'An encrypted, high-volume real-time chat application integrating a Gemini AI assistant that significantly boosted user engagement.'
  },
  {
    id: 3,
    title: 'CuraWave',
    tech: ['Flask', 'Docker', 'AWS', 'WebRTC', 'ZegoCloud'],
    desc: 'A highly scalable microservices architecture for low-latency peer-to-peer video consultations, supplemented by an AI chatbot for patient queries.',
    codeLink: 'https://github.com/g0dofbot/CuraWave'
  },
  {
    id: 4,
    title: 'Face RecogPro',
    tech: ['Python', 'OpenCV', 'Haar Cascade', 'LBPH'],
    desc: 'An on-device facial recognition attendance system achieving up to 94% accuracy and automating CSV data logging.',
    codeLink: 'https://github.com/g0dofbot/Real-Time-Facial-Recognition'
  },
  {
    id: 5,
    title: 'FanQuest',
    tech: ['React', 'Tailwind', 'Gemini 2.0', 'Ticketmaster API', 'MongoDB MCP', 'Stripe'],
    desc: 'FanQuest is an AI-powered, end-to-end trip planner designed specifically for fans traveling to live concerts, sports, and esports. It features a conversational interface driven by an advanced LLM agent that autonomously orchestrates the booking flow.',
    isProduction: true
  }
];

export default function CaseStudies({ isManga }) {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Clean up before re-applying or when switching modes
    ScrollTrigger.getAll().forEach(t => t.kill());
    cardsRef.current.forEach(card => {
      if (card) gsap.set(card, { clearProps: 'all' });
    });

    if (isManga) return; // Completely disable GSAP scroll logic in manga mode to prevent lag

    // Only apply GSAP scroll animations if user prefers motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion && window.innerWidth > 768) {
      const cards = cardsRef.current;
      
      // Create a unified timeline for perfectly sequenced scrolling
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${cards.length * 100}%`,
          pin: true,
          scrub: true,
        }
      });

      // Animate each card sequentially onto the stack
      cards.forEach((card, index) => {
        if (index === 0) return; // First card stays as base initially

        tl.fromTo(card,
          { 
            y: window.innerHeight, 
            scale: 0.8, 
            opacity: 0
          },
          {
            y: 0,
            scale: 1 - ((cards.length - 1 - index) * 0.05), // Stack scaling
            opacity: 1,
            ease: 'none',
          }
        );
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [isManga]);

  return (
    <section 
      id="work"
      className="case-studies-section" 
      ref={containerRef} 
      style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}
    >
      <div className="section-container" style={{ position: 'relative', width: '100%', height: '80vh' }}>
        <h2 style={{ position: 'absolute', top: 0, left: '2rem', fontSize: '2rem', zIndex: 100 }}>Selected Work</h2>
        
        <div className="cards-wrapper" style={{ position: 'relative', width: '100%', height: '100%', marginTop: '4rem' }}>
          {projects.map((proj, i) => (
            <div 
              key={proj.id}
              ref={el => cardsRef.current[i] = el}
              className="case-card"
              style={{
                position: 'absolute',
                top: '10%',
                left: '5%',
                width: '90%',
                height: '70%',
                padding: '3rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                zIndex: i,
                backgroundColor: 'var(--color-bg)', // Solid base to prevent GPU overdraw
                backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: '0 -10px 40px rgba(0,0,0,0.8)',
                willChange: 'transform, opacity',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <h3 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-text-primary)' }}>
                  {proj.title}
                  {proj.isProduction && (
                    <span 
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.875rem',
                        marginLeft: '1rem',
                        padding: '0.25rem 0.75rem',
                        background: 'rgba(234, 179, 8, 0.1)',
                        color: '#EAB308',
                        borderRadius: 'var(--radius-pill)',
                        verticalAlign: 'middle',
                        animation: 'pulse 2s infinite'
                      }}
                    >
                      <Sparkles size={14} /> In Production
                    </span>
                  )}
                </h3>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  {proj.demoLink && (
                    <a href={proj.demoLink} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'var(--color-accent)', color: '#fff', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', fontWeight: 500 }}>
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  <a 
                    href={proj.codeLink || '#'} 
                    target="_blank" 
                    rel="noreferrer"
                    className="view-code-btn"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--color-text-primary)', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', fontWeight: 500, transition: 'all 0.2s ease', position: 'relative', overflow: 'hidden' }}
                  >
                    <Code size={16} /> View Code
                  </a>
                </div>
              </div>

              <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', marginBottom: '2rem', maxWidth: '800px', marginTop: '1rem' }}>
                {proj.desc}
              </p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {proj.tech.map(t => (
                  <span 
                    key={t} 
                    className="font-mono"
                    style={{ 
                      padding: '0.5rem 1rem', 
                      background: 'rgba(139, 92, 246, 0.1)', 
                      color: 'var(--color-accent)', 
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.875rem'
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes pulse {
          0% { opacity: 1; box-shadow: 0 0 0 0 rgba(234, 179, 8, 0.4); }
          50% { opacity: 0.8; box-shadow: 0 0 0 10px rgba(234, 179, 8, 0); }
          100% { opacity: 1; box-shadow: 0 0 0 0 rgba(234, 179, 8, 0); }
        }
        .view-code-btn:hover {
          background: rgba(139, 92, 246, 0.1) !important;
          border-color: rgba(139, 92, 246, 0.5) !important;
        }
        .view-code-btn:active {
          transform: scale(0.95);
          box-shadow: inset 0 0 15px rgba(139, 92, 246, 0.6);
        }
        .view-code-btn::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: rgba(139, 92, 246, 0.4);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: width 0.4s ease-out, height 0.4s ease-out, opacity 0.4s ease-out;
          opacity: 0;
        }
        .view-code-btn:active::after {
          width: 200px;
          height: 200px;
          opacity: 1;
          transition: 0s;
        }
        @media (max-width: 768px) {
          .case-studies-section { height: auto !important; display: block !important; padding: 4rem 1rem !important; }
          .case-studies-section .section-container { height: auto !important; }
          .case-studies-section h2 { position: relative !important; left: 0 !important; margin-bottom: 2rem !important; }
          .cards-wrapper { height: auto !important; display: flex !important; flex-direction: column !important; gap: 2rem !important; margin-top: 2rem !important; }
          .case-card { position: relative !important; top: auto !important; left: auto !important; width: 100% !important; height: auto !important; padding: 1.5rem !important; transform: none !important; opacity: 1 !important; }
          .case-card h3 { font-size: 1.75rem !important; }
        }
      `}</style>
    </section>
  );
}
