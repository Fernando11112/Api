import { ObjectId, Collection } from "mongodb";
import { getDb } from "../../config/database";
import { Loan } from "./loans.model";

export class LoanRepository {
  private collection(): Collection<Loan> { return getDb().collection<Loan>("loans"); }
  async create(data: Omit<Loan, "_id">): Promise<Loan> {
    const result = await this.collection().insertOne(data as Loan);
    return { _id: result.insertedId, ...data };
  }
  async findAll(): Promise<Loan[]> { return this.collection().find().sort({ createdAt: -1 }).toArray(); }
  async findById(id: ObjectId): Promise<Loan | null> { return this.collection().findOne({ _id: id }); }
  async update(id: ObjectId, data: Partial<Loan>): Promise<Loan | null> {
    const result = await this.collection().findOneAndUpdate({ _id: id }, { $set: data }, { returnDocument: "after" });
    return result ?? null;
  }
  async delete(id: ObjectId): Promise<boolean> { return (await this.collection().deleteOne({ _id: id })).deletedCount === 1; }
}
