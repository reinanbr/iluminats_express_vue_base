import type {
  Article,
  ArticlesResponse,
  ArticleContentResponse,
  ArticleFilters,
  Book,
  BooksResponse,
  Assessment,
  AssessmentResult,
  AssessmentAnswer,
  ApiResponse
} from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

class ApiClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        ...options
      })

      const data: ApiResponse<T> = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`)
      }

      return data
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error)
      throw error
    }
  }

  // ========== ARTICLES ==========
  async getArticles(filters: ArticleFilters = {}): Promise<ArticlesResponse> {
    const params = new URLSearchParams()
    
    if (filters.category) params.append('category', filters.category)
    if (filters.tags?.length) params.append('tags', filters.tags.join(','))
    if (filters.author) params.append('author', filters.author)
    if (filters.page) params.append('page', filters.page.toString())
    if (filters.limit) params.append('limit', filters.limit.toString())
    if (filters.search) params.append('search', filters.search)

    const query = params.toString()
    const endpoint = `/articles${query ? `?${query}` : ''}`
    
    const response = await this.request<ArticlesResponse>(endpoint)
    return response.data!
  }

  async getArticleBySlug(slug: string): Promise<ArticleContentResponse> {
    const response = await this.request<ArticleContentResponse>(`/articles/${slug}`)
    return response.data!
  }

  async getArticlesByCategory(category: 'filosofia' | 'neurociencia'): Promise<Article[]> {
    const response = await this.request<Article[]>(`/articles/category/${category}`)
    return response.data!
  }

  async searchArticles(term: string): Promise<Article[]> {
    const response = await this.request<Article[]>(`/articles/search/${encodeURIComponent(term)}`)
    return response.data!
  }

  // ========== BOOKS ==========
  async getBooks(): Promise<BooksResponse> {
    const response = await this.request<BooksResponse>('/books')
    return response.data!
  }

  async getBooksByCategory(category: 'filosofia' | 'neurociencia'): Promise<Book[]> {
    const response = await this.request<Book[]>(`/books/category/${category}`)
    return response.data!
  }

  async getRecommendedBooks(limit: number = 5): Promise<Book[]> {
    const response = await this.request<Book[]>(`/books/recommended/${limit}`)
    return response.data!
  }

  async searchBooks(term: string): Promise<Book[]> {
    const response = await this.request<Book[]>(`/books/search/${encodeURIComponent(term)}`)
    return response.data!
  }

  // ========== ASSESSMENTS ==========
  async getAvailableAssessments(): Promise<Array<{ type: string; title: string; description: string }>> {
    const response = await this.request<Array<{ type: string; title: string; description: string }>>('/assessments')
    return response.data!
  }

  async getAssessment(type: 'tea' | 'superdotacao' | 'tdah'): Promise<Assessment> {
    const response = await this.request<Assessment>(`/assessments/${type}`)
    return response.data!
  }

  async submitAssessment(
    type: 'tea' | 'superdotacao' | 'tdah',
    answers: AssessmentAnswer[]
  ): Promise<AssessmentResult> {
    const response = await this.request<AssessmentResult>(`/assessments/${type}/submit`, {
      method: 'POST',
      body: JSON.stringify({ answers })
    })
    return response.data!
  }

  async validateAssessmentAnswers(
    type: 'tea' | 'superdotacao' | 'tdah',
    answers: AssessmentAnswer[]
  ): Promise<{ valid: boolean }> {
    const response = await this.request<{ valid: boolean }>(`/assessments/${type}/validate`, {
      method: 'POST',
      body: JSON.stringify({ answers })
    })
    return response.data!
  }

  // ========== HEALTH ==========
  async healthCheck(): Promise<{ status: string; timestamp: string; environment: string }> {
    const response = await this.request<{ status: string; timestamp: string; environment: string }>('/health')
    return response.data!
  }
}

export const apiClient = new ApiClient()
export default apiClient
