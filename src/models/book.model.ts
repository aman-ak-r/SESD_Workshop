import mongoose, { Schema, Document } from 'mongoose';

export interface IBook extends Document {
    title: string;
    author: string;
    price: number;
    stock: number;
    category: string;
    isbn: string;
    createdAt: Date;
    updatedAt: Date;
}

const BookSchema: Schema = new Schema({
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    category: { type: String, required: true, trim: true },
    isbn: { type: String, required: true, unique: true, trim: true }
}, {
    timestamps: true
});

// Index for search
BookSchema.index({ title: 'text', author: 'text', category: 'text' });

export const BookModel = mongoose.model<IBook>('Book', BookSchema);
