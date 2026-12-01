const items = [
  'agentic ai',
  'backend engineering',
  'automation pipelines',
  'langgraph',
  'rag pipelines',
  'fastapi',
  'llm evaluation',
  'computer vision',
];

export default function Ticker() {
  const row = [...items, ...items];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {row.map((item, index) => (
          <span className="ticker-item" key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
