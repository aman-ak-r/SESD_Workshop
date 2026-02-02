import mongoose, { Model, Document } from 'mongoose';

/**
 * Generic Base Repository that implements common CRUD operations.
 * T corresponds to the Mongoose Document interface.
 */
export abstract class BaseRepository<T extends Document> {
    constructor(protected readonly model: Model<T>) { }

    async create(data: Partial<T>): Promise<T> {
        const entity = new this.model(data);
        return await entity.save();
    }

    async findAll(filter: any = {}, skip: number = 0, limit: number = 10, sort: any = { createdAt: -1 }): Promise<T[]> {
        return await this.model.find(filter).sort(sort).skip(skip).limit(limit);
    }

    async findById(id: string): Promise<T | null> {
        return await this.model.findById(id);
    }

    async findOne(filter: any): Promise<T | null> {
        return await this.model.findOne(filter);
    }

    async update(id: string, data: any): Promise<T | null> {
        return await this.model.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id: string): Promise<T | null> {
        return await this.model.findByIdAndDelete(id);
    }

    async count(filter: any = {}): Promise<number> {
        return await this.model.countDocuments(filter);
    }
}
