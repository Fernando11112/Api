import { ObjectId, Collection } from "mongodb";
import { getDb } from "../../config/database";
import { Book } from "./books.model";

export class BookRepository {
  private collection(): Collection<Book> { return getDb().collection<Book>("books"); }
  async create(data: Omit<Book, "_id">): Promise<Book> {
    const result = await this.collection().insertOne(data as Book);
    return { _id: result.insertedId, ...data };
  }
  async findAll(): Promise<Book[]> { return this.collection().find().sort({ createdAt: -1 }).toArray(); }
  async findById(id: ObjectId): Promise<Book | null> { return this.collection().findOne({ _id: id }); }
  async update(id: ObjectId, data: Partial<Book>): Promise<Book | null> {
    const result = await this.collection().findOneAndUpdate({ _id: id }, { $set: data }, { returnDocument: "after" });
    return result ?? null;
  }
  async delete(id: ObjectId): Promise<boolean> { return (await this.collection().deleteOne({ _id: id })).deletedCount === 1; }
}
