// Portfolio project data.
// Confidentiality: clients are never named, and no fixed engagement durations are published.
export const projects = [
  {
    id: 'video-localization',
    title: 'Video Localization & QA Pipeline',
    sprite: 'film',
    dates: '2026 – Present',
    status: 'Currently maintaining',
    pitch:
      'An automated long-form video localization and QA pipeline for an enterprise client, with chunked translation, validation retries, and AI-generated visual assets.',
    desc: 'Built and maintained a production video localization pipeline for a freelance enterprise client. The system chunks long videos under API limits, stitches translated segments, validates dubbing outputs with an automated Gemini API layer, and integrates asynchronous visual asset generation.',
    bullets: [
      "Automated end-to-end long-form video localization across 600+ minutes of enterprise media, by architecting a Python, FastAPI, and ffmpeg pipeline that chunks video under Perso AI's 30-min limit and stitches translated segments.",
      'Eliminated manual translation QA bottlenecks across multi-stage dubbing runs, by engineering an automated Gemini API validation layer that triggers re-dub retries up to a retry ceiling before human escalation.',
      'Accelerated localized visual production with 20+ digital art assets delivered to date, by integrating asynchronous Seedream 5.0 Pro API generation workflows into the production service layer.',
    ],
    caseStudy: {
      problem: 'Manual localization and QA slowed down multi-stage dubbing runs.',
      solution:
        'Chunk and stitch pipeline, an automated Gemini validation and retry layer, and async visual asset generation.',
      impact: '600+ minutes localized, 20+ assets delivered, QA bottlenecks reduced.',
    },
    confidentiality: 'Enterprise client not named; no fixed engagement duration.',
    tech: [
      'Python',
      'FastAPI',
      'ffmpeg',
      'Gemini API',
      'Perso AI',
      'Seedream 5.0 Pro',
      'Automation',
      'QA',
      'Media Pipeline',
    ],
  },
  {
    id: 'botsarches',
    title: 'BOTserches: Autonomous Multi-Agent Research Orchestrator',
    sprite: 'terminal',
    dates: '2025',
    status: 'Completed project',
    pitch:
      'A 4-agent LangGraph research system that synthesizes multi-source research, scores relevance, and self-corrects through review-and-retry loops.',
    desc: 'Built a stateful multi-agent research orchestrator with validator, parallel researcher, synthesis, and judge agents. The judge agent calculates a quantitative relevance metric and triggers conditional retry loops. Includes real-time multi-user report streaming and instant PDF export.',
    bullets: [
      'Automated deep multi-source research synthesis across a 4-agent stateful workflow, by orchestrating validator, parallel sub-agent researcher, and synthesis nodes using Python, LangGraph, and MCP.',
      'Enforced factual relevance and self-correction via a quantitative relevance metric score, by implementing an automated judge agent that evaluates synthesized outputs and triggers conditional review-and-retry loops.',
      'Delivered real-time multi-user report streaming with configurable depth and instant PDF export, by building a stateless high-throughput SSE API layer and Next.js UI supporting user-supplied LLM keys.',
    ],
    caseStudy: {
      problem: 'Research synthesis across many sources is slow and hard to validate.',
      solution:
        'A 4-agent LangGraph pipeline with a validator, parallel researchers, synthesis, and a judge/review loop.',
      impact:
        'The judge agent scores outputs against a quantitative relevance metric and triggers review-and-retry; the interface adds configurable research depth, multi-user streaming, user-supplied LLM keys, and instant PDF export.',
    },
    tech: [
      'Agentic AI',
      'LangGraph',
      'MCP',
      'Multi-Agent Systems',
      'Next.js',
      'Python',
      'SSE',
      'PDF Export',
    ],
    repo: 'https://github.com/g0dofbot/BOTserches',
  },
  {
    id: 'hr-onboarding',
    title: 'HR Onboarding Automation System',
    sprite: 'badge',
    dates: 'Apr 2026',
    status: 'Project',
    pitch:
      'A multi-agent RAG platform that automates candidate intake, document verification, policy Q&A, and onboarding approvals.',
    desc: 'Built a multi-agent HR onboarding automation platform with FastAPI and React.js. The system uses OCR and schema validation for document verification, RAG for policy Q&A, and adaptive state-transition logic for onboarding approvals and exception routing.',
    bullets: [
      'Reduced manual HR onboarding operations by 80%+ across candidate intake and policy Q&A, by developing a multi-agent RAG automation platform in FastAPI and React.js.',
      'Automated employee identity and compliance verification across multi-document onboarding packets, by integrating OCR extraction and schema validation pipelines into the intake flow.',
      'Improved end-to-end onboarding workflow efficiency by 60% from intake to approval, by engineering adaptive FastAPI state-transition logic and automated exception routing.',
    ],
    caseStudy: {
      problem: 'Manual onboarding operations across intake, document checks, policy Q&A, and approvals.',
      solution:
        'Multi-agent RAG, OCR extraction, schema validation, and state-transition with exception routing.',
      impact: '80%+ reduction in manual operations, 60% workflow efficiency improvement.',
    },
    tech: ['Agentic AI', 'RAG', 'FastAPI', 'React.js', 'OCR', 'Automation', 'Workflow', 'HR Tech'],
  },
  {
    id: 'insightviz',
    title: 'InsightViz: GenAI Analytics Platform',
    sprite: 'chart',
    dates: 'Aug – Nov 2025',
    status: 'Completed project',
    pitch:
      'A natural-language analytics platform that generates and safely executes Python/Pandas analysis inside isolated cloud sandboxes.',
    desc: 'Built a GenAI analytics platform that converts natural-language questions into Python/Pandas analysis and interactive charts. LLM-generated scripts run inside E2B cloud sandboxes, with Streamlit dashboards for exploration.',
    bullets: [
      'Automated natural-language data analysis across datasets of 10,000+ records, by integrating multiple LLMs for query interpretation and dynamic Python/Pandas code synthesis.',
      'Enabled secure execution of 15+ statistical and chart analysis types, by running LLM-generated scripts inside isolated E2B cloud sandboxes with Matplotlib and Plotly rendering.',
      'Reduced exploratory insight generation time by 40% for analytical workflows, by automating data cleaning, aggregation, and interactive dashboard rendering in Streamlit.',
    ],
    caseStudy: {
      problem: 'Exploratory data analysis is slow and requires coding.',
      solution:
        'Natural-language query, LLM-generated Pandas/Python, secure E2B sandbox execution, and chart rendering.',
      impact: '10,000+ records, 15+ analysis types, 40% faster insight generation.',
    },
    tech: ['GenAI', 'LLMs', 'Streamlit', 'Pandas', 'E2B', 'Matplotlib', 'Plotly', 'Data Analytics'],
    repo: 'https://github.com/g0dofbot/InsightViz',
  },
  {
    id: 'curawave',
    title: 'CuraWave: Telemedicine Platform',
    sprite: 'cross',
    dates: '2023 – 2024',
    status: 'Completed project',
    pitch:
      'A containerized telemedicine platform with real-time video consultations and automated zero-downtime deployments.',
    desc: 'Built a telemedicine platform using Flask microservices, Docker, WebRTC, AWS, and GitHub Actions CI/CD. Decomposed monolithic clinical services into containerized services, delivered low-latency video consultations, and automated zero-downtime deployments.',
    bullets: [
      'Reduced backend deployment bottlenecks by 30% across 3 staging and production environments, by decomposing monolithic clinical services into containerized Flask and Docker microservices.',
      'Delivered real-time video consultations at under 200 ms latency across 500+ sessions, by engineering peer-to-peer WebRTC signaling and low-overhead media routing.',
      'Achieved 100% automated zero-downtime deployments across cloud environments, by configuring AWS S3, CloudFront, and automated GitHub Actions CI/CD pipelines.',
    ],
    caseStudy: {
      problem:
        'Monolithic clinical services caused deployment bottlenecks; video consultations needed low latency.',
      solution:
        'Flask and Docker microservices, WebRTC signaling, and AWS with GitHub Actions CI/CD.',
      impact: '30% fewer deployment bottlenecks, under 200 ms latency across 500+ sessions, 100% automated zero-downtime deployments.',
    },
    tech: ['Flask', 'Docker', 'Microservices', 'WebRTC', 'AWS', 'GitHub Actions', 'CI/CD', 'Telemedicine'],
  },
  {
    id: 'facerecogpro',
    title: 'FaceRecogPro',
    sprite: 'face',
    dates: 'Feb – Oct 2024',
    status: 'Completed project',
    pitch:
      'An on-device real-time facial recognition and attendance system optimized for accuracy and privacy.',
    desc: 'Built a real-time facial identification and attendance desktop system using OpenCV Haar Cascade and LBPH. Improved accuracy from 75–80% to 94% across 1,200 faces and 5,000+ trials, while keeping all biometric processing on-device.',
    bullets: [
      'Improved real-time facial identification accuracy from 75–80% to 94% across 1,200 faces and 5,000+ trials, by tuning OpenCV Haar Cascade detection and LBPH feature extraction parameters.',
      'Sustained smooth real-time attendance logging at 20–30 FPS for 50 concurrent users, by optimizing frame preprocessing and local inference pipelines in Python.',
      'Preserved biometric data privacy with zero external cloud latency, by executing all facial recognition and attendance persistence on-device via a Tkinter desktop interface.',
    ],
    caseStudy: {
      problem: 'Real-time face identification and attendance without any cloud dependency.',
      solution: 'An on-device OpenCV and LBPH pipeline with a Tkinter interface.',
      impact: '94% accuracy, 20–30 FPS, 50 concurrent users.',
    },
    confidentiality: 'All biometric processing and attendance storage stay local.',
    tech: ['Computer Vision', 'OpenCV', 'Python', 'Face Recognition', 'LBPH', 'Haar Cascade', 'Tkinter', 'Privacy'],
    repo: 'https://github.com/g0dofbot/Real-Time-Facial-Recognition',
  },
];
