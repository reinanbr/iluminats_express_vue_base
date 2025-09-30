import fs from 'fs';
import path from 'path';
import { Book, BooksResponse } from '../types';

export class BookService {
  private booksPath = path.join(__dirname, '../../data/books.json');

  /**
   * Carrega a lista de livros do arquivo JSON
   */
  private loadBooks(): Book[] {
    try {
      const data = fs.readFileSync(this.booksPath, 'utf-8');
      return JSON.parse(data) as Book[];
    } catch (error) {
      console.error('Erro ao carregar livros:', error);
      return [];
    }
  }

  /**
   * Obtém todos os livros
   */
  public getAllBooks(): BooksResponse {
    const books = this.loadBooks();
    
    // Obter categorias únicas
    const categories = [...new Set(books.map(book => book.category))];

    return {
      books,
      categories
    };
  }

  /**
   * Obtém livros por categoria
   */
  public getBooksByCategory(category: 'filosofia' | 'neurociencia'): Book[] {
    const books = this.loadBooks();
    return books.filter(book => book.category === category);
  }

  /**
   * Obtém um livro por ID
   */
  public getBookById(id: number): Book | null {
    const books = this.loadBooks();
    return books.find(book => book.id === id) || null;
  }

  /**
   * Busca livros por texto
   */
  public searchBooks(searchTerm: string): Book[] {
    const books = this.loadBooks();
    const term = searchTerm.toLowerCase();

    return books.filter(book =>
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.description.toLowerCase().includes(term) ||
      book.tags.some(tag => tag.toLowerCase().includes(term))
    );
  }

  /**
   * Obtém livros recomendados (com maior rating)
   */
  public getRecommendedBooks(limit: number = 5): Book[] {
    const books = this.loadBooks();
    return books
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  }

  /**
   * Obtém estatísticas dos livros
   */
  public getBookStats() {
    const books = this.loadBooks();
    
    const totalBooks = books.length;
    const categoryCounts = books.reduce((acc, book) => {
      acc[book.category] = (acc[book.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const averageRating = books.reduce((sum, book) => sum + book.rating, 0) / totalBooks;

    return {
      totalBooks,
      categoryCounts,
      averageRating
    };
  }
}
