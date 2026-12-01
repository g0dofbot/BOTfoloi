const groups = [
  {
    title: 'Languages',
    items: ['Python', 'Java', 'C++', 'TypeScript', 'JavaScript', 'Golang (project-level)'],
  },
  {
    title: 'Core CS',
    items: ['Data Structures & Algorithms', 'OOP & Design Patterns', 'Complexity Analysis', 'System Design'],
  },
  {
    title: 'Backend, Web & Cloud',
    items: [
      'Node.js',
      'Flask',
      'FastAPI',
      'Express',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'EJS',
      'AWS (EC2, S3)',
      'Docker',
      'Kubernetes',
      'Microservices',
      'REST/GraphQL APIs',
      'WebSockets',
      'gRPC & Protobuf (project-level)',
      'Postman',
    ],
  },
  {
    title: 'Agentic AI, ML & LLM Tooling',
    items: [
      'LangGraph',
      'LangChain',
      'MCP',
      'Claude Code',
      'Antigravity',
      'RAG Pipelines',
      'Prompt Engineering',
      'LLM Evaluation Pipelines',
      'PyTorch',
      'TensorFlow',
      'scikit-learn',
      'XGBoost',
      'Hugging Face',
      'OpenCV',
      'Gemini API',
      'LLMs',
    ],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'SQL', 'Redis', 'MongoDB', 'PL/SQL (coursework)'],
  },
  {
    title: 'Data & Analysis',
    items: ['Pandas', 'Matplotlib', 'Plotly', 'Streamlit', 'E2B'],
  },
  {
    title: 'Dev Tools & Methods',
    items: ['Git', 'GitHub Actions', 'CI/CD', 'Agile/Scrum', 'Linux (coursework)'],
  },
  {
    title: 'Excel & BI',
    items: ['Excel', 'Power BI (basic dashboards)'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="sec">
      <div className="wrap">
        <div className="sec-head reveal" data-jp="技術">
          <span className="sec-index">04</span>
          <h2 className="sec-title">Technical Skills</h2>
          <span className="sec-rule" />
        </div>

        <div className="skill-grid">
          {groups.map((group, index) => (
            <section
              className="pixel-panel skill-group reveal"
              key={group.title}
              style={{ '--d': `${80 + index * 60}ms` }}
            >
              <h3>
                {group.title}
                <span className="sys-id">MOD {String(index + 1).padStart(2, '0')}</span>
              </h3>
              <div className="skill-list">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
