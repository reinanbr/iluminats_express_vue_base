import { Router, Request, Response } from 'express';
import { BookService } from '../services/BookService';
import { ApiResponse } from '../types';

const router = Router();
const bookService = new BookService();

/**
 * GET /api/books
 * Retorna todos os livros
 */
router.get('/', (req: Request, res: Response) => {
  try {
    const result = bookService.getAllBooks();

    const response: ApiResponse<typeof result> = {
      success: true,
      data: result
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar livros:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/books/category/:category
 * Retorna livros de uma categoria específica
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

    const books = bookService.getBooksByCategory(category);

    const response: ApiResponse<typeof books> = {
      success: true,
      data: books
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar livros por categoria:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/books/:id
 * Retorna um livro específico
 */
router.get('/:id', (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'ID inválido'
      };
      return res.status(400).json(response);
    }

    const book = bookService.getBookById(id);

    if (!book) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Livro não encontrado'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<typeof book> = {
      success: true,
      data: book
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar livro:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/books/search/:term
 * Busca livros por termo
 */
router.get('/search/:term', (req: Request, res: Response) => {
  try {
    const { term } = req.params;
    const books = bookService.searchBooks(term);

    const response: ApiResponse<typeof books> = {
      success: true,
      data: books
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar livros:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/books/recommended/:limit?
 * Retorna livros recomendados
 */
router.get('/recommended/:limit?', (req: Request, res: Response) => {
  try {
    const limit = req.params.limit ? parseInt(req.params.limit) : 5;
    const books = bookService.getRecommendedBooks(limit);

    const response: ApiResponse<typeof books> = {
      success: true,
      data: books
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar livros recomendados:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/books/stats
 * Retorna estatísticas dos livros
 */
router.get('/stats', (req: Request, res: Response) => {
  try {
    const stats = bookService.getBookStats();

    const response: ApiResponse<typeof stats> = {
      success: true,
      data: stats
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao obter estatísticas dos livros:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

export default router;
