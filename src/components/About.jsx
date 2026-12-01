const facts = [
  'B.Tech CSE, VIT — CGPA 8.47/10',
  'Recent graduate with Provisional Degree Certificate',
  '400+ DSA problems solved',
  'Codeforces Pupil (1286 peak rating)',
  'Based in India · Open to remote roles',
];

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <div className="sec-head reveal" data-jp="経歴">
          <span className="sec-index">02</span>
          <h2 className="sec-title">About Me</h2>
          <span className="sec-rule" />
        </div>

        <div className="about-grid">
          <div className="about-copy reveal">
            <p>
              I’m a recent Computer Science graduate from Vellore Institute of Technology (VIT), focused
              on agentic AI, backend engineering, and automation. My work spans multi-agent LangGraph
              systems, RAG pipelines, LLM evaluation workflows, FastAPI services, Dockerized
              microservices, and computer-vision projects.
            </p>
            <p>
              I care about systems that are not just demos: pipelines that validate their own outputs,
              APIs that handle retries and failures cleanly, and interfaces that make complex workflows
              usable. I’ve worked on production media localization, HR onboarding automation, research
              orchestration, and real-time facial recognition, and I’m currently building and improving
              AI document-evaluation workflows for a client.
            </p>
          </div>

          <aside className="pixel-panel sleeve reveal" style={{ '--d': '140ms' }}>
            <div className="sleeve-disc" aria-hidden="true" />
            <div className="sleeve-cover">
              <img src="/pp.jpg" alt="Abhinav Vashishtha" />
              <span className="sleeve-stamp" aria-hidden="true">
                AV
              </span>
            </div>
            <div className="sleeve-meta">
              <span className="sleeve-side">Side A · liner notes</span>
              <div className="tracklist">
                {facts.map((fact, index) => (
                  <div className="track" key={fact}>
                    <span className="track-no">{String(index + 1).padStart(2, '0')}</span>
                    <span>{fact}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
