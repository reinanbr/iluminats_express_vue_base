import fs from 'fs';
import path from 'path';
import { Article, ArticleFilters, ArticlesResponse, ArticleContentResponse } from '../types';

export class ArticleService {
  private articlesPath = path.join(__dirname, '../../data/articles.json');
  private contentPath = path.join(__dirname, '../../data/content');

  /**
   * Carrega a lista de artigos do arquivo JSON
   */
  private loadArticles(): Article[] {
    try {
      const data = fs.readFileSync(this.articlesPath, 'utf-8');
      return JSON.parse(data) as Article[];
    } catch (error) {
      console.error('Erro ao carregar artigos:', error);
      return [];
    }
  }

  /**
   * Obtém todos os artigos com filtros opcionais
   */
  public getArticles(filters: ArticleFilters = {}): ArticlesResponse {
    let articles = this.loadArticles();

    // Aplicar filtros
    if (filters.category) {
      articles = articles.filter(article => article.category === filters.category);
    }

    if (filters.tags && filters.tags.length > 0) {
      articles = articles.filter(article => 
        filters.tags!.some(tag => article.tags.includes(tag))
      );
    }

    if (filters.author) {
      articles = articles.filter(article => 
        article.author.toLowerCase().includes(filters.author!.toLowerCase())
      );
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      articles = articles.filter(article => 
        article.title.toLowerCase().includes(searchTerm) ||
        article.excerpt.toLowerCase().includes(searchTerm) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    // Ordenar por data de publicação (mais recente primeiro)
    articles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    // Paginação
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedArticles = articles.slice(startIndex, endIndex);

    // Obter categorias e tags únicas
    const allArticles = this.loadArticles();
    const categories = [...new Set(allArticles.map(article => article.category))];
    const tags = [...new Set(allArticles.flatMap(article => article.tags))];

    return {
      articles: paginatedArticles,
      total: articles.length,
      page,
      limit,
      categories,
      tags
    };
  }

  /**
   * Obtém um artigo específico pelo slug
   */
  public getArticleBySlug(slug: string): ArticleContentResponse | null {
    const articles = this.loadArticles();
    const article = articles.find(a => a.slug === slug);

    if (!article) {
      return null;
    }

    // Carregar conteúdo HTML
    const contentFile = path.join(this.contentPath, `${slug}.html`);
    
    try {
      const content = fs.readFileSync(contentFile, 'utf-8');
      
      // Obter artigos relacionados (mesma categoria, excluindo o atual)
      const relatedArticles = articles
        .filter(a => a.id !== article.id && a.category === article.category)
        .slice(0, 3);

      return {
        article,
        content,
        relatedArticles
      };
    } catch (error) {
      console.error(`Erro ao carregar conteúdo do artigo ${slug}:`, error);
      return null;
    }
  }

  /**
   * Obtém artigos por categoria
   */
  public getArticlesByCategory(category: 'filosofia' | 'neurociencia'): Article[] {
    const articles = this.loadArticles();
    return articles.filter(article => article.category === category);
  }

  /**
   * Obtém artigos por tag
   */
  public getArticlesByTag(tag: string): Article[] {
    const articles = this.loadArticles();
    return articles.filter(article => article.tags.includes(tag));
  }

  /**
   * Busca artigos por texto
   */
  public searchArticles(searchTerm: string): Article[] {
    const articles = this.loadArticles();
    const term = searchTerm.toLowerCase();

    return articles.filter(article =>
      article.title.toLowerCase().includes(term) ||
      article.excerpt.toLowerCase().includes(term) ||
      article.author.toLowerCase().includes(term) ||
      article.tags.some(tag => tag.toLowerCase().includes(term))
    );
  }

  /**
   * Obtém estatísticas dos artigos
   */
  public getArticleStats() {
    const articles = this.loadArticles();
    
    const totalArticles = articles.length;
    const categoryCounts = articles.reduce((acc, article) => {
      acc[article.category] = (acc[article.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const authorCounts = articles.reduce((acc, article) => {
      acc[article.author] = (acc[article.author] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const tagCounts = articles.reduce((acc, article) => {
      article.tags.forEach(tag => {
        acc[tag] = (acc[tag] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>);

    return {
      totalArticles,
      categoryCounts,
      authorCounts,
      tagCounts,
      averageReadTime: articles.reduce((sum, article) => sum + article.readTime, 0) / totalArticles
    };
  }
}
