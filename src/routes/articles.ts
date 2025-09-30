import { Router, Request, Response } from 'express';
import { ArticleService } from '../services/ArticleService';
import { ApiResponse, ArticleFilters } from '../types';

const router = Router();
const articleService = new ArticleService();

/**
 * GET /api/articles
 * Retorna lista de artigos com filtros opcionais
 */
router.get('/', (req: Request, res: Response) => {
  try {
    const filters: ArticleFilters = {
      category: req.query.category as 'filosofia' | 'neurociencia',
      tags: req.query.tags ? (req.query.tags as string).split(',') : undefined,
      author: req.query.author as string,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
      search: req.query.search as string
    };

    const result = articleService.getArticles(filters);

    const response: ApiResponse<typeof result> = {
      success: true,
      data: result
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar artigos:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/articles/:slug
 * Retorna um artigo específico com seu conteúdo
 */
router.get('/:slug', (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const result = articleService.getArticleBySlug(slug);

    if (!result) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Artigo não encontrado'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<typeof result> = {
      success: true,
      data: result
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar artigo:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/articles/category/:category
 * Retorna artigos de uma categoria específica
 */
router.get('/category/:category', (req: Request, res: Response) => {
  try {
    const category = req.params.category as 'filosofia' | 'neurociencia';
    
    if (!['filosofia', 'neurociencia'].includes(category)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Categoria inválida'
      };
      return res.status(400).json(response);
    }

    const articles = articleService.getArticlesByCategory(category);

    const response: ApiResponse<typeof articles> = {
      success: true,
      data: articles
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar artigos por categoria:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/articles/tag/:tag
 * Retorna artigos com uma tag específica
 */
router.get('/tag/:tag', (req: Request, res: Response) => {
  try {
    const { tag } = req.params;
    const articles = articleService.getArticlesByTag(tag);

    const response: ApiResponse<typeof articles> = {
      success: true,
      data: articles
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar artigos por tag:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/articles/search/:term
 * Busca artigos por termo
 */
router.get('/search/:term', (req: Request, res: Response) => {
  try {
    const { term } = req.params;
    const articles = articleService.searchArticles(term);

    const response: ApiResponse<typeof articles> = {
      success: true,
      data: articles
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar artigos:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/articles/stats
 * Retorna estatísticas dos artigos
 */
router.get('/stats', (req: Request, res: Response) => {
  try {
    const stats = articleService.getArticleStats();

    const response: ApiResponse<typeof stats> = {
      success: true,
      data: stats
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao obter estatísticas:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

export default router;
