import { Request, Response, NextFunction } from 'express';
import { BookService } from '../services/book.service';

export class BookController {
    private bookService: BookService;

    constructor() {
        this.bookService = new BookService();
    }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const book = await this.bookService.createBook(req.body);
            res.status(201).json({ success: true, data: book });
        } catch (error) {
            next(error);
        }
    };

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.bookService.getAllBooks(req.query);
            res.status(200).json({ success: true, ...result });
        } catch (error) {
            next(error);
        }
    };

    getOne = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const book = await this.bookService.getBookById(req.params.id as string);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }
            res.status(200).json({ success: true, data: book });
        } catch (error) {
            next(error);
        }
    };

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const book = await this.bookService.updateBook(req.params.id as string, req.body);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }
            res.status(200).json({ success: true, data: book });
        } catch (error) {
            next(error);
        }
    };

    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const book = await this.bookService.deleteBook(req.params.id as string);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }
            res.status(200).json({ success: true, message: 'Book deleted successfully' });
        } catch (error) {
            next(error);
        }
    };
}
