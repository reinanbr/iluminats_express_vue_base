/**
 * Modelo de dados para artigos do blog
 */
export interface Article {
  id: number;
  title: string;
  slug: string;
  author: string;
  publishedAt: string;
  tags: string[];
  category: 'filosofia' | 'neurociencia';
  excerpt: string;
  readTime: number; // em minutos
  thumbnail: string;
}

/**
 * Modelo de dados para livros recomendados
 */
export interface Book {
  id: number;
  title: string;
  author: string;
  category: 'filosofia' | 'neurociencia';
  description: string;
  amazonLink: string;
  rating: number;
  tags: string[];
}

/**
 * Resposta da API para lista de artigos
 */
export interface ArticlesResponse {
  articles: Article[];
  total: number;
  page: number;
  limit: number;
  categories: string[];
  tags: string[];
}

/**
 * Resposta da API para conteúdo do artigo
 */
export interface ArticleContentResponse {
  article: Article;
  content: string;
  relatedArticles?: Article[];
}

/**
 * Resposta da API para livros
 */
export interface BooksResponse {
  books: Book[];
  categories: string[];
}

/**
 * Modelo para resultados de neuroavaliação
 */
export interface AssessmentResult {
  id: string;
  type: 'tea' | 'superdotacao' | 'tdah';
  score: number;
  interpretation: string;
  recommendations: string[];
  completedAt: string;
  answers: AssessmentAnswer[];
}

/**
 * Modelo para respostas de questionário
 */
export interface AssessmentAnswer {
  questionId: number;
  answer: number | string;
}

/**
 * Modelo para perguntas de questionário
 */
export interface AssessmentQuestion {
  id: number;
  text: string;
  type: 'likert' | 'multiple' | 'boolean';
  options?: string[];
  category?: string;
}

/**
 * Modelo para questionários de neuroavaliação
 */
export interface Assessment {
  id: string;
  title: string;
  type: 'tea' | 'superdotacao' | 'tdah';
  description: string;
  disclaimer: string;
  questions: AssessmentQuestion[];
  scoringRules: ScoringRule[];
}

/**
 * Regras de pontuação para questionários
 */
export interface ScoringRule {
  category: string;
  minScore: number;
  maxScore: number;
  interpretation: string;
  recommendations: string[];
}

/**
 * Parâmetros de filtro para artigos
 */
export interface ArticleFilters {
  category?: 'filosofia' | 'neurociencia';
  tags?: string[];
  author?: string;
  page?: number;
  limit?: number;
  search?: string;
}

/**
 * Resposta padrão da API
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
