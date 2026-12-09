import { ObjectId } from "mongodb";
import { Loan, LoanDTO } from "./loans.model";
import { LoanRepository } from "./loans.repository";
import { BadRequestError, NotFoundError } from "../../shared/errors/AppError";
import { getDb } from "../../config/database";

export class LoanService {
  private repository = new LoanRepository();

  async create(data: LoanDTO): Promise<Loan> {
    const bookId = this.id(data.bookId, "bookId");
    const book = await getDb().collection("books").findOne({ _id: bookId });
    if (!book) throw new NotFoundError("El libro no existe");
    if (book.available !== true) throw new BadRequestError("El libro no está disponible");
    const userName = this.text(data.userName, "userName");
    if (!data.loanDate || Number.isNaN(new Date(data.loanDate).getTime())) throw new BadRequestError("loanDate es obligatorio y debe ser una fecha válida");
    const loanDate = new Date(data.loanDate);
    const now = new Date();
    const loan = await this.repository.create({ bookId, userName, loanDate, returned: false, createdAt: now, updatedAt: now });
    await getDb().collection("books").updateOne({ _id: bookId }, { $set: { available: false, updatedAt: now } });
    return loan;
  }

  async findAll(): Promise<Loan[]> { return this.repository.findAll(); }

  async findById(id: string): Promise<Loan> {
    const loan = await this.repository.findById(this.id(id, "id"));
    if (!loan) throw new NotFoundError("Préstamo no encontrado");
    return loan;
  }

  async update(id: string, data: LoanDTO): Promise<Loan> {
    const objectId = this.id(id, "id");
    const loan = await this.repository.findById(objectId);
    if (!loan) throw new NotFoundError("Préstamo no encontrado");
    const changes: Partial<Loan> = {};
    if (data.userName !== undefined) changes.userName = this.text(data.userName, "userName");
    if (data.loanDate !== undefined) {
      const date = new Date(data.loanDate);
      if (Number.isNaN(date.getTime())) throw new BadRequestError("loanDate no es válida");
      changes.loanDate = date;
    }
    if (data.returned !== undefined) {
      if (typeof data.returned !== "boolean") throw new BadRequestError("returned debe ser booleano");
      changes.returned = data.returned;
      if (data.returned) {
        changes.returnDate = data.returnDate ? new Date(data.returnDate) : new Date();
        if (Number.isNaN(changes.returnDate.getTime())) throw new BadRequestError("returnDate no es válida");
        await getDb().collection("books").updateOne({ _id: loan.bookId }, { $set: { available: true, updatedAt: new Date() } });
      }
    }
    if (data.returnDate !== undefined && data.returned !== true) {
      const date = new Date(data.returnDate);
      if (Number.isNaN(date.getTime())) throw new BadRequestError("returnDate no es válida");
      changes.returnDate = date;
    }
    if (!Object.keys(changes).length) throw new BadRequestError("No hay datos para actualizar");
    changes.updatedAt = new Date();
    return (await this.repository.update(objectId, changes)) as Loan;
  }

  async delete(id: string): Promise<void> {
    const objectId = this.id(id, "id");
    const loan = await this.repository.findById(objectId);
    if (!loan) throw new NotFoundError("Préstamo no encontrado");
    if (!loan.returned) await getDb().collection("books").updateOne({ _id: loan.bookId }, { $set: { available: true, updatedAt: new Date() } });
    await this.repository.delete(objectId);
  }

  private text(value: unknown, field: string): string {
    if (typeof value !== "string" || value.trim() === "") throw new BadRequestError(`El campo '${field}' es obligatorio`);
    return value.trim();
  }
  private id(value: unknown, field: string): ObjectId {
    if (typeof value !== "string" || !ObjectId.isValid(value)) throw new BadRequestError(`${field} inválido`);
    return new ObjectId(value);
  }
}
