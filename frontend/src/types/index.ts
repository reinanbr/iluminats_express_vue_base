// Compartilhado com o backend
export interface Article {
  id: number
  title: string
  slug: string
  author: string
  publishedAt: string
  tags: string[]
  category: 'filosofia' | 'neurociencia'
  excerpt: string
  readTime: number
  thumbnail: string
}

export interface Book {
  id: number
  title: string
  author: string
  category: 'filosofia' | 'neurociencia'
  description: string
  amazonLink: string
  rating: number
  tags: string[]
}

export interface AssessmentResult {
  id: string
  type: 'tea' | 'superdotacao' | 'tdah'
  score: number
  interpretation: string
  recommendations: string[]
  completedAt: string
  answers: AssessmentAnswer[]
}

export interface AssessmentAnswer {
  questionId: number
  answer: number | string
}

export interface AssessmentQuestion {
  id: number
  text: string
  type: 'likert' | 'multiple' | 'boolean'
  options?: string[]
  category?: string
}

export interface Assessment {
  id: string
  title: string
  type: 'tea' | 'superdotacao' | 'tdah'
  description: string
  disclaimer: string
  questions: AssessmentQuestion[]
  scoringRules: ScoringRule[]
}

export interface ScoringRule {
  category: string
  minScore: number
  maxScore: number
  interpretation: string
  recommendations: string[]
}

export interface ArticlesResponse {
  articles: Article[]
  total: number
  page: number
  limit: number
  categories: string[]
  tags: string[]
}

export interface ArticleContentResponse {
  article: Article
  content: string
  relatedArticles?: Article[]
}

export interface BooksResponse {
  books: Book[]
  categories: string[]
}

export interface ArticleFilters {
  category?: 'filosofia' | 'neurociencia'
  tags?: string[]
  author?: string
  page?: number
  limit?: number
  search?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}
