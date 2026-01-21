import { Project } from '@/types'

export const projectsData: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Recommendation Engine',
    description: 'A sophisticated recommendation system that uses machine learning algorithms to provide personalized content suggestions. Built with Python, TensorFlow, and deployed on AWS.',
    techStack: ['Python', 'TensorFlow', 'AWS', 'Docker'],
    demoLink: 'https://example.com/demo1',
    githubLink: 'https://github.com/ai-developer/project1',
    thumbnail: '/images/projects/project1.jpg',
    features: [
      'Personalized content recommendations',
      'Machine learning algorithms',
      'Real-time processing',
      'Scalable cloud deployment'
    ]
  },
  {
    id: '2',
    title: 'Natural Language Processing Chatbot',
    description: 'An intelligent chatbot that understands and responds to user queries using NLP techniques. Features sentiment analysis and context awareness for more natural conversations.',
    techStack: ['Python', 'spaCy', 'NLTK', 'React', 'Node.js'],
    demoLink: 'https://example.com/demo2',
    githubLink: 'https://github.com/ai-developer/project2',
    thumbnail: '/images/projects/project2.jpg',
    features: [
      'Natural language understanding',
      'Sentiment analysis',
      'Context-aware responses',
      'Multi-platform integration'
    ]
  },
  {
    id: '3',
    title: 'Computer Vision Image Analyzer',
    description: 'A computer vision application that can identify and classify objects in images with high accuracy. Used for quality control in manufacturing processes.',
    techStack: ['Python', 'OpenCV', 'PyTorch', 'Flask', 'React'],
    demoLink: 'https://example.com/demo3',
    githubLink: 'https://github.com/ai-developer/project3',
    thumbnail: '/images/projects/project3.jpg',
    features: [
      'Object detection and classification',
      'High accuracy recognition',
      'Quality control automation',
      'Real-time image processing'
    ]
  }
]