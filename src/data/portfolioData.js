export const portfolioData = {
  personalInfo: {
    name: "Ishita Chaubey",
    title: "AI Engineer | Machine Learning Engineer | Full Stack AI Developer",
    subheadline: "Building intelligent systems that combine Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, Agentic AI, NLP, Predictive Analytics, and Full-Stack Engineering to solve real-world problems.",
    email: "ishitax2004@gmail.com",
    location: "Pune, Maharashtra, India",
    github: "https://github.com/ishita2004", // Actual GitHub Profile
    linkedin: "https://www.linkedin.com/in/ishita-chaubey-332819265/", // Actual LinkedIn Profile
    resumeUrl: "https://drive.google.com/file/d/14-xHPCXSpHULvM7h7FniwVw_KCb3j7XL/view?usp=drive_link", // Google Drive Link
    about: {
      bio: "I am an AI Engineer and Full Stack Developer passionate about building intelligent systems that transform complex data into actionable insights.",
      intro: "My expertise spans Machine Learning, Deep Learning, Natural Language Processing, Generative AI, AI Agents, Predictive Analytics, and Full Stack Development. I have hands-on experience building and deploying scalable AI-powered products using Python, React, FastAPI, Flask, Node.js, MongoDB, MySQL, and modern cloud technologies.",
      education: {
        degree: "B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)",
        institution: "Vellore Institute of Technology (VIT)",
        cgpa: "8.92",
        status: "Completed"
      }
    }
  },

  experience: [
    {
      role: "Business Analysis Intern",
      company: "EagleBurgmann India Pvt. Ltd.",
      duration: "May 2025 – June 2025",
      description: "Built a full-stack Business Intelligence Dashboard using React, Flask, MySQL, and REST APIs.",
      responsibilities: [
        "Developed interactive KPI dashboards containing executive-level analytics.",
        "Created real-time data visualizations using Highcharts and Plotly.",
        "Conducted exploratory data analysis (EDA) on datasets with over 500K+ records.",
        "Improved dashboard loading and rendering performance by 35% using optimized query structures.",
        "Integrated SHAP (SHapley Additive exPlanations) to explain machine learning model predictions.",
        "Implemented secure CSV and PDF export modules for business report compilation.",
        "Designed dynamic multi-criteria filtering and reporting modules for division managers."
      ],
      techStack: ["React", "Flask", "Python", "MySQL", "Plotly", "Highcharts", "Pandas", "NumPy", "SHAP"]
    }
  ],

  projects: [
    {
      id: "smartbiziq",
      title: "SmartBizIQ – Intelligent Business Analytics & Forecasting Platform",
      tagline: "AI-Powered Business Intelligence & Sales Forecasting Platform",
      description: "A comprehensive AI-powered business intelligence platform designed to help organizations make data-driven decisions through forecasting, customer analytics, anomaly detection, and intelligent recommendations.",
      overview: "SmartBizIQ processes massive datasets (1M+ records) to provide real-time KPI dashboards, sales predictions, customer segmentation, and autonomous recommendations. It features an integrated Gemini-powered NLP business chatbot to allow users to ask conversational questions about their data.",
      problemStatement: "Organizations often struggle to extract actionable insights from raw operational data, relying on static reports and manual forecasting which leads to delayed decisions and missed sales opportunities.",
      features: [
        "Interactive KPI Dashboards displaying real-time business health metrics",
        "Sales Forecasting engine using statistical and deep learning models",
        "Customer Segmentation and Churn Prediction matrices",
        "NLP Business Chatbot allowing direct conversational database queries",
        "Anomaly Detection for automated fraud/discrepancy alerts",
        "Scalable ETL Data Pipelines utilizing MySQL and MongoDB databases"
      ],
      models: ["ARIMA", "Prophet", "LSTM", "GRU", "K-Means", "DBSCAN", "Random Forest", "XGBoost"],
      techStack: {
        frontend: ["React", "Bootstrap", "Chart.js", "Plotly"],
        backend: ["FastAPI", "Python"],
        database: ["MySQL", "MongoDB"],
        mlAi: ["Scikit-learn", "TensorFlow", "Pandas", "NumPy"],
        genAi: ["Gemini API"]
      },
      challenges: "Handling time-series sales data with seasonal shifts and high variance. Solved by blending Prophet and LSTM architectures, achieving a combined model prediction accuracy exceeding 92%.",
      impact: [
        "92%+ sales prediction accuracy",
        "Processed 1M+ operational records in under 3 seconds",
        "Tracked and analyzed 50+ business KPIs automatically",
        "Delivered automated buy/sell recommendations for inventory optimization"
      ],
      github: "https://github.com/ishita2004/smartbiziq",
      demo: "https://smartbiziq.vercel.app/"
    },
    {
      id: "investoranalysis",
      title: "InvestorAnalysis – AI-Powered Investment & Personal Finance Assistant",
      tagline: "Stock Forecasting, Risk Assessment, and Portfolio Optimizer",
      description: "A smart investment platform designed to help users manage portfolios, analyze stock performance, assess risks, monitor expenses, and make data-driven investment decisions using AI-powered recommendations.",
      overview: "InvestorAnalysis integrates real-time financial APIs and historical market data to perform portfolio tracking, risk analysis, sector diversification metrics, and stock forecasting. It delivers personalized recommendations using Machine Learning models.",
      problemStatement: "Retail investors face challenges in managing assets across sectors, assessing market volatility risks, and timing transactions without complex financial modeling tools.",
      features: [
        "Real-time Portfolio Tracking with automated ROI monitoring",
        "Risk Analysis metrics powered by statistical correlation matrices",
        "Stock Forecasting using time-series models and GARCH volatility estimation",
        "Automated sector diversification and asset rebalancing recommendations",
        "Smart Alerts tracking custom price thresholds and anomalies"
      ],
      models: ["Random Forest", "XGBoost", "Prophet", "GARCH Models", "Correlation Analysis"],
      techStack: {
        frontend: ["React", "Chart.js", "Plotly", "Highcharts"],
        backend: ["Flask", "Python"],
        database: ["MySQL", "MongoDB"],
        apis: ["Zerodha Kite Connect", "Financial Modeling Prep APIs"]
      },
      challenges: "Integrating market feeds asynchronously without blocking UI rendering. Resolved using Redis task queueing and WebSocket streaming, enabling zero-lag chart updates.",
      impact: [
        "Automated comprehensive analysis of multi-asset portfolios",
        "Real-time calculation of risk-return profiles",
        "Precise AI-driven buy/sell signals based on historical patterns",
        "Streamlined budget tracking and expense monitoring"
      ],
      github: "https://github.com/ishita2004/InvestorAnalysis",
      demo: "#"
    },
    {
      id: "emotion-script",
      title: "Emotion-Aware Script Generation using CrewAI and Deep Learning",
      tagline: "Multimodal Emotion Detection & Agentic Story Writing System",
      description: "A multimodal AI system that combines emotion detection and agentic AI workflows to generate context-aware scripts based on user emotions derived from audio, video, and text inputs.",
      overview: "This system takes audio clips (for spectrogram analysis), video feeds (for facial expression detection), or text blocks, processes them through deep learning emotion-classification networks, and feeds the detected emotional state into a CrewAI multi-agent crew to generate stories matching the mood.",
      problemStatement: "Content creators spend hours tailoring scripts to specific moods. Existing AI writing assistants generate generic content lacking emotional resonance or contextual alignment with the creator's intent.",
      features: [
        "Multimodal Emotion Recognition (Audio voice tone + Video facial expressions + Text sentiment)",
        "Deep Learning classification using CNNs and Spectrogram Feature Extraction",
        "CrewAI Multi-Agent script compilation (Research Agent, Writer Agent, Editor Agent)",
        "Real-time webcam and audio pipeline processing",
        "Exportable formatted scripts optimized for scripts, blogs, or dialogue"
      ],
      models: ["CNN Models", "Emotion Recognition CNN", "Spectrogram Analysis (Librosa)", "Multimodal Embeddings", "CrewAI Orchestration"],
      techStack: {
        frontend: ["React", "Tailwind CSS"],
        backend: ["FastAPI", "Node.js"],
        ai: ["CrewAI", "TensorFlow", "OpenCV", "Python", "LangChain"]
      },
      challenges: "Aligning temporal outputs from separate audio and video neural networks. Solved by implementing a late-fusion embedding alignment layer that merges audio and facial classification logits.",
      impact: [
        "100% automated emotion-responsive script generation",
        "Dynamic mood coordination across three specialized CrewAI agents",
        "Real-time emotion predictions with high classification confidence scores"
      ],
      github: "https://github.com/ishita2004/AI_Video_Repurposer", // Maps to AI_Video_Repurposer or similar
      demo: "#"
    }
  ],

  aiLab: [
    {
      id: 4,
      title: "Sentiment Analysis API",
      description: "Built a complete machine learning pipeline for sentiment classification using NLP techniques and deployed it through a FastAPI-based REST service.",
      techStack: ["Python", "Scikit-learn", "FastAPI", "NLTK", "Docker"],
      concepts: ["TF-IDF", "Feature Engineering", "Classification", "API Deployment"],
      metrics: "91% F1-score | <20ms inference time",
      github: "https://github.com/ishita2004/sentiment-api",
      demo: "https://sentiment-api-h5kf.onrender.com"
    },
    {
      id: 5,
      title: "RAG Chatbot",
      description: "Developed a Retrieval-Augmented Generation system capable of answering questions from uploaded documents using embeddings and vector search.",
      techStack: ["LangChain", "ChromaDB", "FAISS", "OpenAI / Groq", "Streamlit"],
      concepts: ["RAG", "Embeddings", "Vector Databases", "Prompt Engineering"],
      metrics: "Supports PDF, CSV, TXT | Context retrieval accuracy ~95%"
    },
    {
      id: 6,
      title: "Autonomous AI Research Agent",
      description: "Built a tool-calling AI agent capable of planning, reasoning, performing web research, and generating structured reports autonomously.",
      techStack: ["LangGraph", "LangChain", "OpenAI", "Tavily Search", "Python"],
      concepts: ["ReAct Framework", "Tool Calling", "Agentic Workflows", "Memory Systems"],
      metrics: "Multi-loop reasoning | Automated search synthesis",
      github: "https://github.com/ishita2004/ai_agent",
      demo: "https://aiagent-b2jce5enxzz7etvhpnq5uw.streamlit.app/"
    },
    {
      id: 7,
      title: "Domain-Specific LLM Fine-Tuning Lab",
      description: "Fine-tuned open-source language models using LoRA and QLoRA techniques to create specialized assistants for domain-specific tasks.",
      techStack: ["Transformers", "PEFT", "Hugging Face", "Ollama", "Weights & Biases"],
      concepts: ["Parameter-Efficient Fine-Tuning", "LoRA", "QLoRA", "Evaluation Frameworks"],
      metrics: "Reduced footprint by 75% | Validated on custom benchmark sets"
    },
    {
      id: 8,
      title: "Multimodal AI Pipeline",
      description: "Built a production-style AI pipeline combining computer vision, language models, and agent automation for intelligent workflows.",
      techStack: ["GPT-4o", "LLaVA", "Gradio", "LangChain", "GitHub Actions"],
      concepts: ["Vision Language Models (VLM)", "MLOps", "AI Automation", "Pipeline Monitoring"],
      metrics: "Automated CV-to-text pipeline | Continuous integration checkups"
    }
  ],

  skills: {
    "Artificial Intelligence": [
      "Machine Learning", "Deep Learning", "NLP", "Generative AI", "Agentic AI", "Computer Vision", "Time Series Forecasting"
    ],
    "Programming": [
      "Python", "Java", "JavaScript", "SQL", "C++"
    ],
    "Frontend": [
      "React", "HTML", "CSS", "Bootstrap", "Tailwind CSS"
    ],
    "Backend": [
      "FastAPI", "Flask", "Node.js", "REST APIs"
    ],
    "Databases": [
      "MySQL", "MongoDB"
    ],
    "Data Science": [
      "Pandas", "NumPy", "Scikit-learn", "TensorFlow"
    ],
    "Visualization": [
      "Tableau", "Power BI", "Plotly", "Highcharts", "Chart.js"
    ],
    "Cloud & DevOps": [
      "Azure", "AWS", "Docker", "GitHub Actions"
    ]
  },

  certifications: [
    {
      title: "Microsoft Azure AI Engineer Associate",
      issuer: "Microsoft",
      logo: "azure"
    },
    {
      title: "IBM Data Science Professional Certificate",
      issuer: "IBM",
      logo: "ibm"
    },
    {
      title: "AWS Cloud Architecting",
      issuer: "Amazon Web Services",
      logo: "aws"
    },
    {
      title: "Java Full Stack Certification",
      issuer: "Full Stack Institute",
      logo: "java"
    }
  ],

  achievements: [
    { label: "VIT CGPA", value: "8.92", suffix: "" },
    { label: "AI Projects Built", value: "8", suffix: "+" },
    { label: "Internships Completed", value: "1", suffix: "" },
    { label: "Certifications", value: "4", suffix: "" },
    { label: "Technologies Mastered", value: "20", suffix: "+" }
  ],

  chatbotKB: {
    welcomeMessage: "Hi, I am Ishita's AI Portfolio Assistant! Ask me anything about her skills, projects, VIT B.Tech, or internship. Alternatively, select one of the quick prompts below:",
    quickPrompts: [
      { text: "Tell me about Ishita's internship.", keyword: "intern" },
      { text: "What is her technical stack?", keyword: "skills" },
      { text: "Explain the SmartBizIQ project.", keyword: "smartbiz" },
      { text: "What is her academic background?", keyword: "vit" },
      { text: "Is she open to work?", keyword: "work" }
    ],
    responses: [
      {
        keywords: ["intern", "eagleburgmann", "experience", "work"],
        response: "Ishita was a Business Analysis Intern at EagleBurgmann India Pvt. Ltd. from May 2025 to June 2025. She built a full-stack Business Intelligence Dashboard using React, Flask, MySQL, and REST APIs, analyzing 500K+ records and improving performance by 35%. She also integrated SHAP explainability for model insights."
      },
      {
        keywords: ["skills", "technologies", "stack", "languages"],
        response: "Ishita is proficient in Python, Java, JavaScript, and SQL. Her AI/ML stack includes TensorFlow, Scikit-learn, Pandas, NumPy, LangChain, CrewAI, and LangGraph. For full-stack dev, she uses React, FastAPI, Flask, Node.js, MySQL, and MongoDB."
      },
      {
        keywords: ["smartbiziq", "sales forecasting", "bi"],
        response: "SmartBizIQ is an AI-powered business analytics & forecasting platform that achieves 92%+ forecasting accuracy using ARIMA, Prophet, and LSTM/GRU. It features customer segmentation (K-Means, DBSCAN), anomaly detection, and a Gemini-powered business chatbot."
      },
      {
        keywords: ["investor", "investment", "portfolio"],
        response: "InvestorAnalysis is an AI investment and finance assistant that integrates with the Zerodha Kite Connect API. It performs stock forecasting (Prophet, GARCH), portfolio risk analysis, budget monitoring, and AI recommendations."
      },
      {
        keywords: ["emotion", "script", "crewai", "multimodal"],
        response: "The Emotion-Aware Script Generation system uses computer vision (OpenCV) and audio processing (spectrogram analysis) to classify user emotion. Then, it triggers a CrewAI multi-agent workflow (Research, Writer, Editor agents) to write a script tailored to that mood."
      },
      {
        keywords: ["vit", "college", "gpa", "cgpa", "education", "btech"],
        response: "Ishita completed her B.Tech in Computer Science Engineering (specializing in Artificial Intelligence & Machine Learning) at Vellore Institute of Technology (VIT) with a stellar CGPA of 8.92."
      },
      {
        keywords: ["job", "hire", "recruiter", "work", "opportunities", "full time"],
        response: "Yes! Ishita is actively seeking opportunities as an AI Engineer, Machine Learning Engineer, or Full-Stack AI Developer. You can contact her at ishitax2004@gmail.com, or download her resume using the links on this website."
      },
      {
        keywords: ["lab", "experimental", "sentiment", "rag", "langgraph", "lora", "fine tuning"],
        response: "In her AI Engineering Lab, Ishita works on experimental architectures. Projects include a FastAPI Sentiment Classifier, a LangChain RAG Chatbot (FAISS/ChromaDB), an Autonomous Agent built on LangGraph, open-source model Fine-tuning using PEFT (LoRA/QLoRA), and a Vision-Language Multimodal pipeline."
      },
      {
        keywords: ["contact", "email", "phone", "location", "pune"],
        response: "Ishita is based in Pune, Maharashtra, India. You can email her directly at ishitax2004@gmail.com or connect with her on LinkedIn (linkedin.com/in/ishita-chaubey-332819265) and GitHub (github.com/ishita2004)."
      }
    ],
    fallback: "I'm not fully sure about that detail, but you can email Ishita directly at ishitax2004@gmail.com! Or, try asking about her 'internship', 'projects', 'skills', or 'VIT B.Tech'."
  }
};
