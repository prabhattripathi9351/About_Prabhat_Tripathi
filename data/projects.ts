export interface Project {
  id: string
  number: string
  title: string
  subtitle?: string
  description: string
  tech: string[]
  githubUrl?: string
  liveUrl?: string
}

export const PROJECTS: Project[] = [
  {
    id: 'leetcode-mcp-assistant',
    number: '01',
    title: 'LeetCode GitHub MCP Assistant',
    subtitle: 'MCP Server · AI Tooling',
    description:
      'Connects a personal GitHub repository of solved LeetCode problems directly to Claude Desktop using the Model Context Protocol (MCP) for natural-language topic search and live code retrieval.',
    tech: ['Python', 'MCP SDK', 'GitHub REST API', 'LeetCode GraphQL API', 'Claude Desktop'],
    githubUrl: 'https://github.com/prabhattripathi9351/leetcode-mcp-assistant'
  },
  {
    id: 'sentiment-rag',
    number: '02',
    title: 'SentimentRAG – Lead Call Intelligence',
    subtitle: 'Internship Project',
    description:
      'End-to-end pipeline: audio to transcript, speaker separation, sentiment analysis, summarization and a brochure-based RAG chatbot.',
    tech: ['Python', 'WhisperX', 'Speaker Diarization', 'Sentiment Analysis', 'ChromaDB', 'OCR', 'RAG'],
    githubUrl: 'https://github.com/prabhattripathi9351/rag_based_internship_project'
  },
  {
    id: 'geoface-attend',
    number: '03',
    title: 'GeoFace Attend – Face Recognition Bot',
    subtitle: 'Computer Vision · Automation',
    description:
      'Telegram bot that takes a class group photo, recognises students by face and generates the attendance Excel sheet automatically.',
    tech: ['Python', 'Telegram Bot API', 'Face Recognition', 'Supabase', 'Render', 'Excel'],
    githubUrl: 'https://github.com/prabhattripathi9351/GeoFace-Attend',
    liveUrl: 'https://geo-face-attend.vercel.app/'
  },
  {
    id: 'briefly-ai',
    number: '04',
    title: 'Briefly AI – Dialogue Summarization',
    subtitle: 'Fine-Tuned LLM',
    description:
      'Fine-tuned FLAN-T5 with LoRA for dialogue summarization, deployed live on Hugging Face Spaces.',
    tech: ['FLAN-T5', 'LoRA', 'Hugging Face Transformers', 'Hugging Face Spaces'],
    githubUrl: 'https://github.com/prabhattripathi9351/seq2seq-dialogue-summarizer',
    liveUrl: 'https://prabhat-30-smart-dialogue-summarizer.hf.space/'
  },
  {
    id: 'copd-care-ai',
    number: '05',
    title: 'COPD Care AI (PulmoTech)',
    subtitle: 'Team Project · Backend & Data Lead',
    description:
      'Flask backend + 13-parameter COPD risk model, WhatsApp AI assistant for health queries, breathing exercises, diet plans and nearest pulmonologist search.',
    tech: ['Python', 'Flask', 'Scikit-learn (Random Forest)', 'Firebase', 'WhatsApp AI Assistant'],
    githubUrl: 'https://github.com/prabhattripathi9351/COPD_PREDICTION_MODEL'
  }
]
