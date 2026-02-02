import { BaseRepository } from './base.repository';
import { BookModel, IBook } from '../models/book.model';

export class BookRepository extends BaseRepository<IBook> {
    constructor() {
        super(BookModel);
    }
}
