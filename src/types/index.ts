export interface ProjectCardData {
  slug: string
  name: string
  tagline: string
  goal: string
  capabilities: string[]
  techTags: { label: string; variant?: 'default' | 'agent' | 'rag' | 'fullstack' }[]
  engineeringValue: string
  architectureType: 'agent' | 'rag'
}

export interface CaseStudySection {
  id: string
  title: string
  type: 'text' | 'architecture' | 'decisions' | 'demo'
  content?: string
  architectureType?: 'agent' | 'rag' | 'fullstack'
  decisions?: { question: string; answer: string }[]
  demoSteps?: { image: string; caption: string }[]
}

export interface CaseStudyData {
  slug: string
  name: string
  subtitle: string
  techTags: { label: string; variant?: 'default' | 'agent' | 'rag' | 'fullstack' }[]
  sections: CaseStudySection[]
  githubUrl?: string
  demoUrl?: string
}

export interface EngineeringModule {
  id: string
  title: string
  architectureType: 'agent' | 'rag' | 'fullstack'
  description: string
}

export interface ContactLink {
  label: string
  url: string
  icon: 'github' | 'mail' | 'linkedin'
}
