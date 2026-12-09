import { ObjectId } from "mongodb";
import { Book, BookDTO } from "./books.model";
import { BookRepository } from "./books.repository";
import { BadRequestError, NotFoundError } from "../../shared/errors/AppError";
import { getDb } from "../../config/database";

export class BookService {
  private repository = new BookRepository();

  async create(data: BookDTO): Promise<Book> {
    const title = this.text(data.title, "title");
    const isbn = this.text(data.isbn, "isbn");
    const authorId = this.id(data.authorId, "authorId");
    if (!(await getDb().collection("authors").findOne({ _id: authorId }))) throw new NotFoundError("El autor no existe");
    if (await getDb().collection("books").findOne({ isbn })) throw new BadRequestError("El ISBN ya existe");
    this.validateYear(data.year);
    const now = new Date();
    return this.repository.create({ title, isbn, authorId, year: data.year, available: data.available ?? true, createdAt: now, updatedAt: now });
  }

  async findAll(): Promise<Book[]> { return this.repository.findAll(); }

  async findById(id: string): Promise<Book> {
    const book = await this.repository.findById(this.id(id, "id"));
    if (!book) throw new NotFoundError("Libro no encontrado");
    return book;
  }

  async update(id: string, data: BookDTO): Promise<Book> {
    const objectId = this.id(id, "id");
    const changes: Partial<Book> = {};
    if (data.title !== undefined) changes.title = this.text(data.title, "title");
    if (data.isbn !== undefined) {
      const isbn = this.text(data.isbn, "isbn");
      const other = await getDb().collection("books").findOne({ isbn, _id: { $ne: objectId } });
      if (other) throw new BadRequestError("El ISBN ya existe");
      changes.isbn = isbn;
    }
    if (data.authorId !== undefined) {
      const authorId = this.id(data.authorId, "authorId");
      if (!(await getDb().collection("authors").findOne({ _id: authorId }))) throw new NotFoundError("El autor no existe");
      changes.authorId = authorId;
    }
    if (data.year !== undefined) { this.validateYear(data.year); changes.year = data.year; }
    if (data.available !== undefined) {
      if (typeof data.available !== "boolean") throw new BadRequestError("available debe ser booleano");
      changes.available = data.available;
    }
    if (!Object.keys(changes).length) throw new BadRequestError("No hay datos para actualizar");
    changes.updatedAt = new Date();
    const updated = await this.repository.update(objectId, changes);
    if (!updated) throw new NotFoundError("Libro no encontrado");
    return updated;
  }

  async delete(id: string): Promise<void> {
    if (!(await this.repository.delete(this.id(id, "id")))) throw new NotFoundError("Libro no encontrado");
  }

  private text(value: unknown, field: string): string {
    if (typeof value !== "string" || value.trim() === "") throw new BadRequestError(`El campo '${field}' es obligatorio`);
    return value.trim();
  }
  private validateYear(value: unknown): void {
    if (value !== undefined && !Number.isInteger(value)) throw new BadRequestError("year debe ser un entero");
  }
  private id(value: unknown, field: string): ObjectId {
    if (typeof value !== "string" || !ObjectId.isValid(value)) throw new BadRequestError(`${field} inválido`);
    return new ObjectId(value);
  }
}
