import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Article, ArticleFilters, ArticlesResponse, ArticleContentResponse } from '@/types'
import { apiClient } from '@/services/api'

export const useArticlesStore = defineStore('articles', () => {
  // State
  const articles = ref<Article[]>([])
  const currentArticle = ref<ArticleContentResponse | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const pagination = ref({
    total: 0,
    page: 1,
    limit: 10
  })
  const categories = ref<string[]>([])
  const tags = ref<string[]>([])

  // Getters
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => !!error.value)
  const totalPages = computed(() => Math.ceil(pagination.value.total / pagination.value.limit))
  
  const articlesByCategory = computed(() => {
    return (category: 'filosofia' | 'neurociencia') => 
      articles.value.filter(article => article.category === category)
  })

  const featuredArticles = computed(() => 
    articles.value.slice(0, 3)
  )

  // Actions
  async function fetchArticles(filters: ArticleFilters = {}) {
    try {
      loading.value = true
      error.value = null
      
      const response: ArticlesResponse = await apiClient.getArticles(filters)
      
      articles.value = response.articles
      pagination.value = {
        total: response.total,
        page: response.page,
        limit: response.limit
      }
      categories.value = response.categories
      tags.value = response.tags
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao carregar artigos'
      console.error('Error fetching articles:', err)
    } finally {
      loading.value = false
    }
  }

  async function fetchArticleBySlug(slug: string) {
    try {
      loading.value = true
      error.value = null
      
      currentArticle.value = await apiClient.getArticleBySlug(slug)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao carregar artigo'
      console.error('Error fetching article:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function searchArticles(term: string) {
    try {
      loading.value = true
      error.value = null
      
      const results = await apiClient.searchArticles(term)
      articles.value = results
      
      // Reset pagination for search results
      pagination.value = {
        total: results.length,
        page: 1,
        limit: results.length
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro na busca'
      console.error('Error searching articles:', err)
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  function clearCurrentArticle() {
    currentArticle.value = null
  }

  // Initialize
  function $reset() {
    articles.value = []
    currentArticle.value = null
    loading.value = false
    error.value = null
    pagination.value = { total: 0, page: 1, limit: 10 }
    categories.value = []
    tags.value = []
  }

  return {
    // State
    articles,
    currentArticle,
    loading,
    error,
    pagination,
    categories,
    tags,
    
    // Getters
    isLoading,
    hasError,
    totalPages,
    articlesByCategory,
    featuredArticles,
    
    // Actions
    fetchArticles,
    fetchArticleBySlug,
    searchArticles,
    clearError,
    clearCurrentArticle,
    $reset
  }
})
