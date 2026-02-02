import { BookRepository } from '../repositories/book.repository';
import { IBook } from '../models/book.model';

export class BookService {
    private bookRepository: BookRepository;

    constructor() {
        this.bookRepository = new BookRepository();
    }

    async createBook(data: Partial<IBook>): Promise<IBook> {
        return await this.bookRepository.create(data);
    }

    async getAllBooks(query: any) {
        const page = parseInt(query.page as string) || 1;
        const limit = parseInt(query.limit as string) || 10;
        const skip = (page - 1) * limit;

        // Filtering
        const filter: any = {};
        if (query.search) {
            filter.$text = { $search: query.search as string };
        }
        if (query.category) {
            filter.category = query.category;
        }
        if (query.minPrice) {
            filter.price = { ...filter.price, $gte: Number(query.minPrice) };
        }
        if (query.maxPrice) {
            filter.price = { ...filter.price, $lte: Number(query.maxPrice) };
        }

        // Sorting
        const sort: any = {};
        if (query.sortBy) {
            const parts = (query.sortBy as string).split(':');
            sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
        } else {
            sort.createdAt = -1;
        }

        const books = await this.bookRepository.findAll(filter, skip, limit, sort);
        const total = await this.bookRepository.count(filter);

        return {
            books,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

    async getBookById(id: string): Promise<IBook | null> {
        return await this.bookRepository.findById(id);
    }

    async updateBook(id: string, data: Partial<IBook>): Promise<IBook | null> {
        return await this.bookRepository.update(id, data);
    }

    async deleteBook(id: string): Promise<IBook | null> {
        return await this.bookRepository.delete(id);
    }
}
