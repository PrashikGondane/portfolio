export type ProjectCategory =
  | 'All'
  | 'AI / Agents'
  | 'RAG'
  | 'Full-Stack / Web'
  | 'ML / Data';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  sourceLabel: 'Featured Resume + GitHub' | 'GitHub Repository';
  description: string;
  highlights: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
  stars: number;
  language: string;
  updatedAt: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'emerald';
  skills: {
    name: string;
    detail?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  bullets: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface PipelineArchitecture {
  id: string;
  label: string;
  title: string;
  repoName: string;
  repoUrl: string;
  summary: string;
  nodes: {
    step: string;
    name: string;
    detail: string;
    status: string;
  }[];
}

export const portfolioData = {
  profile: {
    name: 'Prashik Gondane',
    initials: 'PG',
    title: 'Generative AI Engineer',
    rotatingRoles: [
      'Generative AI Engineer',
      'Autonomous Agentic Workflows',
      'Production RAG Pipelines',
      'LangGraph & FastAPI Systems',
    ],
    location: 'Nagpur, Maharashtra',
    country: 'India',
    email: 'prashikgondane321@gmail.com',
    phone: '+91 9067517976',
    phoneHref: 'tel:+919067517976',
    githubUrl: 'https://github.com/PrashikGondane',
    githubHandle: 'PrashikGondane',
    // Update with your custom LinkedIn URL or keep the verified handle below
    linkedinUrl: 'https://www.linkedin.com/in/prashik-gondane',
    resumeUrl: `${import.meta.env.BASE_URL}PrashikGondane_Resume.pdf`,
    availability: 'Open to Generative AI & Backend AI Roles',
    headline:
      'Designing reliable autonomous agents, structured RAG pipelines, and scalable AI backends.',
    summary:
      'Generative AI Engineer with a B.Tech in Information Technology and hands-on experience building autonomous agentic workflows and RAG applications. Proficient in Python, LangGraph, LangChain, FastAPI, and n8n, with practical experience integrating LLMs, vector databases, and structured outputs into production-ready tools. Focused on designing reliable, scalable AI pipelines and automating complex workflows from prototype to deployment.',
    languages: ['Marathi', 'English', 'Hindi'],
    hobbies: ['Cricket', 'Swimming'],
    publicReposCount: 17,
  },

  pipelineDemos: [
    {
      id: 'blog-writer',
      label: 'LangGraph Agent',
      title: 'Autonomous Agentic Blog Writer',
      repoName: 'langgraph-lab',
      repoUrl: 'https://github.com/PrashikGondane/langgraph-lab',
      summary:
        'Orchestrator-Worker state graph with live Tavily web research, parallel section writers, and automated diagram generation.',
      nodes: [
        {
          step: '01',
          name: 'Router & Planner',
          detail: 'Decomposes topic into structured Pydantic section specs',
          status: 'Orchestrator',
        },
        {
          step: '02',
          name: 'Tavily Research Node',
          detail: 'Fetches live web context when external facts are required',
          status: 'Tool Call',
        },
        {
          step: '03',
          name: 'Parallel Workers',
          detail: 'Generates technical sections concurrently via Send API',
          status: 'Fan-out',
        },
        {
          step: '04',
          name: 'Reducer & Diagrammer',
          detail: 'Synthesizes Markdown and embeds Gemini-generated visuals',
          status: 'Output',
        },
      ],
    },
    {
      id: 'youtube-rag',
      label: 'RAG Pipeline',
      title: 'AI-Powered YouTube Q&A Chatbot',
      repoName: 'langchain-fundamentals-and-projects',
      repoUrl:
        'https://github.com/PrashikGondane/langchain-fundamentals-and-projects',
      summary:
        'End-to-end Retrieval-Augmented Generation pipeline indexing YouTube transcripts in FAISS for grounded Q&A.',
      nodes: [
        {
          step: '01',
          name: 'Transcript Loader',
          detail: 'Extracts timestamped video captions from any YouTube URL',
          status: 'Ingest',
        },
        {
          step: '02',
          name: 'Chunking & Embeddings',
          detail: 'Splits text and encodes vectors with Qwen3-Embedding',
          status: 'Vectorize',
        },
        {
          step: '03',
          name: 'FAISS Similarity Search',
          detail: 'Retrieves top-k relevant transcript segments per query',
          status: 'Retrieve',
        },
        {
          step: '04',
          name: 'Gemini LCEL Chain',
          detail: 'Produces grounded, context-specific answers in Streamlit',
          status: 'Generate',
        },
      ],
    },
  ] satisfies PipelineArchitecture[],

  skillCategories: [
    {
      id: 'ai-automation',
      title: 'AI & Automation',
      subtitle: 'Agent orchestration, retrieval pipelines & API serving',
      accent: 'cyan',
      skills: [
        { name: 'LangChain', detail: 'LCEL, Runnables, Parsers' },
        { name: 'LangGraph', detail: 'Stateful Graphs, HITL, Memory' },
        { name: 'Retrieval-Augmented Generation (RAG)', detail: 'FAISS, Chunking' },
        { name: 'Large Language Models (LLMs)', detail: 'Gemini, OpenAI, HF' },
        { name: 'Prompt Engineering', detail: 'Structured Outputs, Pydantic' },
        { name: 'n8n', detail: 'Workflow Automation' },
        { name: 'FastAPI', detail: 'Async REST APIs, JWT' },
      ],
    },
    {
      id: 'languages-tools',
      title: 'Languages & Tools',
      subtitle: 'Core engineering stack, observability & web foundations',
      accent: 'emerald',
      skills: [
        { name: 'Python', detail: 'Primary AI & Backend' },
        { name: 'C', detail: 'Systems & Fundamentals' },
        { name: 'Git & GitHub', detail: 'Version Control' },
        { name: 'VS Code', detail: 'IDE & Debugging' },
        { name: 'LangSmith', detail: 'Tracing & Evaluation' },
        { name: 'TypeScript & React.js', detail: 'Full-Stack UI' },
        { name: 'PostgreSQL & SQLite', detail: 'Persistence & Checkpoints' },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'agentic-blog-writer',
      title: 'Autonomous Agentic Blog Writer',
      category: 'AI / Agents',
      featured: true,
      sourceLabel: 'Featured Resume + GitHub',
      description:
        'Agentic Technical Blog Writer built with LangGraph following an Orchestrator-Worker architecture. Plans article structure, executes live Tavily web research when needed, writes sections in parallel, and automatically generates and embeds technical diagrams into the final Markdown output.',
      highlights: [
        'Router → Research (Tavily) → Orchestrator → Parallel Workers → Reducer pipeline',
        'Structured section planning enforced via Pydantic schemas & Gemini API',
        'Interactive Streamlit frontend (`bwa_frontend.py`) backed by LangGraph state',
      ],
      techStack: ['LangGraph', 'Gemini API', 'Tavily', 'Pydantic', 'Streamlit'],
      repoUrl: 'https://github.com/PrashikGondane/langgraph-lab',
      stars: 0,
      language: 'Python',
      updatedAt: 'Dec 2026',
    },
    {
      id: 'youtube-qa-rag',
      title: 'AI-Powered YouTube Q&A Chatbot',
      category: 'RAG',
      featured: true,
      sourceLabel: 'Featured Resume + GitHub',
      description:
        'Retrieval-Augmented Generation (RAG) application built with LangChain that lets users paste any YouTube video URL and ask context-specific questions grounded directly in the video transcript.',
      highlights: [
        'Automated transcript ingestion via `youtube-transcript-api` & recursive splitting',
        'Semantic vector indexing with FAISS and Qwen3-Embedding',
        'Context-grounded response generation powered by Google Gemini & Streamlit',
      ],
      techStack: ['Python', 'LangChain', 'RAG', 'FAISS', 'Gemini', 'Qwen3-Embedding'],
      repoUrl:
        'https://github.com/PrashikGondane/langchain-fundamentals-and-projects',
      stars: 0,
      language: 'Python',
      updatedAt: 'Dec 2026',
    },
    {
      id: 'langgraph-lab',
      title: 'LangGraph & LangSmith Engineering Lab',
      category: 'AI / Agents',
      sourceLabel: 'GitHub Repository',
      description:
        'Comprehensive multi-agent and observability lab covering stateful workflows, Human-in-the-Loop (HITL), SQLite & PostgreSQL short/long-term memory, a tool-calling Streamlit chatbot, and LangSmith tracing/evaluation pipelines.',
      highlights: [
        'Tool-calling chatbot with DuckDuckGo search, calculator & stock API tools',
        'Persistent conversational threads using SqliteSaver & PostgreSQL Docker setup',
        'LangSmith masterclass traces & RAG evaluation (`3_rag_v1` – `3_rag_v4`)',
      ],
      techStack: ['LangGraph', 'LangSmith', 'PostgreSQL', 'SQLite', 'Streamlit', 'Docker'],
      repoUrl: 'https://github.com/PrashikGondane/langgraph-lab',
      stars: 0,
      language: 'Jupyter Notebook / Python',
      updatedAt: 'Dec 2026',
    },
    {
      id: 'langchain-suite',
      title: 'LangChain Fundamentals & LCEL Suite',
      category: 'RAG',
      sourceLabel: 'GitHub Repository',
      description:
        'Structured repository covering core LangChain abstractions from LLMs and chat models to structured outputs, LCEL chains, Runnables, document loaders, text splitters, and cosine-similarity embedding search.',
      highlights: [
        'TypedDict, Pydantic & JSON Schema structured output enforcement',
        'Parallel & conditional LCEL chains with RunnableBranch & RunnableLambda',
        'Multi-format loaders (PDF, CSV, WebBase, Directory) with Gemini & HF models',
      ],
      techStack: ['LangChain', 'LCEL', 'Pydantic', 'Hugging Face', 'Gemini', 'Python'],
      repoUrl:
        'https://github.com/PrashikGondane/langchain-fundamentals-and-projects',
      stars: 0,
      language: 'Python',
      updatedAt: 'Dec 2026',
    },
    {
      id: 'fast-api-task-manager',
      title: 'Task Manager REST API',
      category: 'Full-Stack / Web',
      sourceLabel: 'GitHub Repository',
      description:
        'Production-structured RESTful backend built with FastAPI, SQLAlchemy, and PostgreSQL, implementing user registration, HS256 JWT authentication, Argon2 password hashing, and protected CRUD endpoints.',
      highlights: [
        'Modular controller / DTO / model / router architecture in Python',
        'PyJWT bearer authentication dependency & Argon2 hashing via pwdlib',
        'Typed environment configuration using Pydantic Settings & SQLAlchemy ORM',
      ],
      techStack: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'PyJWT', 'Pydantic', 'Uvicorn'],
      repoUrl: 'https://github.com/PrashikGondane/fast-api',
      stars: 0,
      language: 'Python',
      updatedAt: 'Dec 2026',
    },
    {
      id: 'bbms-nextjs',
      title: 'Blood Bank Management System (BBMS)',
      category: 'Full-Stack / Web',
      sourceLabel: 'GitHub Repository',
      description:
        'Full-stack management application engineered with Next.js 16, React 19, TypeScript, Prisma ORM (LibSQL), and NextAuth authentication for managing blood inventory and donor workflows.',
      highlights: [
        'Full-stack TypeScript architecture with Next.js App Router & Prisma ORM',
        'Role-aware authentication via NextAuth & bcryptjs password hashing',
        'Responsive UI built with Tailwind CSS and Lucide React icons',
      ],
      techStack: ['Next.js', 'React 19', 'TypeScript', 'Prisma', 'NextAuth', 'LibSQL'],
      repoUrl: 'https://github.com/PrashikGondane/bbms',
      stars: 0,
      language: 'TypeScript',
      updatedAt: 'Jul 2026',
    },
    {
      id: 'ml-playlist',
      title: '100 Days of ML & Feature Engineering',
      category: 'ML / Data',
      sourceLabel: 'GitHub Repository',
      description:
        'Hands-on machine learning notebook suite covering web scraping, exploratory data analysis, ColumnTransformer pipelines, KNNImputer & MICE imputation, and statistical outlier handling.',
      highlights: [
        'Automated EDA profiling with Sweetviz & multivariate distribution analysis',
        'Advanced missing-data pipelines (KNNImputer, IterativeImputer / MICE)',
        'Outlier trimming & winsorization via Z-score, IQR, and percentile bounds',
      ],
      techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Sweetviz'],
      repoUrl: 'https://github.com/PrashikGondane/ml-playlist',
      stars: 0,
      language: 'Jupyter Notebook',
      updatedAt: 'Dec 2026',
    },
    {
      id: 'online-retail-clustering',
      title: 'Online Retailer Customer Clustering',
      category: 'ML / Data',
      sourceLabel: 'GitHub Repository',
      description:
        'Unsupervised machine learning segmentation project analyzing online retail transaction patterns to cluster customer cohorts for targeted retention and inventory insights.',
      highlights: [
        'RFM-style feature preparation & clustering pipeline in Python',
        'Reproducible virtual environment & dependency manifest',
      ],
      techStack: ['Python', 'Scikit-learn', 'Pandas', 'Clustering', 'Jupyter'],
      repoUrl: 'https://github.com/PrashikGondane/OnlineRetailerDataClustering',
      stars: 0,
      language: 'Jupyter Notebook',
      updatedAt: 'Jun 2026',
    },
    {
      id: 'movie-recommendation',
      title: 'Content-Based Movie Recommender & ML Apps',
      category: 'ML / Data',
      sourceLabel: 'GitHub Repository',
      description:
        'Collection of applied predictive modeling and similarity projects including content-based movie recommendations, laptop price regression, and heart disease classification.',
      highlights: [
        'Vectorized cosine-similarity matching for personalized movie suggestions',
        'Complements `laptop-price-prediction` & `heart-disease-prediction` repos',
      ],
      techStack: ['Python', 'Scikit-learn', 'Cosine Similarity', 'Pandas'],
      repoUrl: 'https://github.com/PrashikGondane/movie-recommendation',
      stars: 0,
      language: 'Jupyter Notebook',
      updatedAt: 'May 2026',
    },
    {
      id: 'sorting-visualizer',
      title: 'Interactive Sorting Visualizer',
      category: 'Full-Stack / Web',
      sourceLabel: 'GitHub Repository',
      description:
        'Browser-based algorithm visualizer built in vanilla JavaScript to animate array comparisons, swaps, and time-complexity behavior in real time.',
      highlights: [
        'Real-time step animation for classic sorting algorithms',
        'Clean DOM-driven controls for array size and execution speed',
      ],
      techStack: ['JavaScript', 'HTML5', 'CSS3', 'Algorithms'],
      repoUrl: 'https://github.com/PrashikGondane/SortingVisualizer',
      stars: 0,
      language: 'JavaScript',
      updatedAt: 'Jul 2024',
    },
  ] as ProjectItem[],

  experience: [
    {
      id: 'gray-matrix',
      role: 'Web Development Intern',
      company: 'Gray Matrix Solutions Pvt. Ltd',
      period: 'Oct 2024 – Jan 2025',
      type: 'Internship',
      bullets: [
        'Developed full-stack web applications using React.js for frontend and Node.js for backend development.',
        'Built responsive and interactive user interfaces with reusable React components.',
        'Integrated frontend and backend functionalities to create scalable web applications.',
        'Collaborated with the development team to test, debug, and improve application performance.',
      ],
      stack: ['React.js', 'Node.js', 'JavaScript', 'REST APIs'],
    },
    {
      id: 'orangebits',
      role: 'Frontend Intern',
      company: 'Orangebits Digital Solutions Private',
      period: '15 Jan 2024 – 15 May 2024',
      type: 'Internship',
      bullets: [
        'Developed responsive and user-friendly web pages using HTML, CSS, JavaScript, and Bootstrap.',
        'Designed and customized website layouts for better user experience and mobile responsiveness.',
        'Worked on frontend components, forms, navigation bars, and interactive UI elements.',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      id: 'ycce',
      degree: 'Bachelor of Technology (Information Technology)',
      institution: 'Yeshwantrao Chavan College of Engineering, Nagpur',
      period: 'Aug 2021 – May 2024',
      location: 'Nagpur, Maharashtra',
    },
    {
      id: 'gp-bhramhapuri',
      degree: 'Diploma in Information Technology',
      institution: 'Government Polytechnic, Bhramhapuri',
      period: 'May 2019 – May 2021',
      location: 'Bhramhapuri, Maharashtra',
    },
  ] satisfies EducationItem[],
};
