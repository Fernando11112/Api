import { ObjectId } from "mongodb";
import { Author, AuthorDTO } from "./authors.model";
import { AuthorRepository } from "./authors.repository";
import { BadRequestError, NotFoundError } from "../../shared/errors/AppError";
import { getDb } from "../../config/database";

export class AuthorService {
  private repository = new AuthorRepository();

  async create(data: AuthorDTO): Promise<Author> {
    const name = this.requireText(data.name, "name");
    const nationality = this.requireText(data.nationality, "nationality");
    this.validateBirthYear(data.birthYear);
    const now = new Date();
    return this.repository.create({ name, nationality, birthYear: data.birthYear, createdAt: now, updatedAt: now });
  }

  async findAll(): Promise<Author[]> { return this.repository.findAll(); }

  async findById(id: string): Promise<Author> {
    const author = await this.repository.findById(this.toId(id));
    if (!author) throw new NotFoundError("Autor no encontrado");
    return author;
  }

  async update(id: string, data: AuthorDTO): Promise<Author> {
    const objectId = this.toId(id);
    const changes: Partial<Author> = {};
    if (data.name !== undefined) changes.name = this.requireText(data.name, "name");
    if (data.nationality !== undefined) changes.nationality = this.requireText(data.nationality, "nationality");
    if (data.birthYear !== undefined) { this.validateBirthYear(data.birthYear); changes.birthYear = data.birthYear; }
    if (Object.keys(changes).length === 0) throw new BadRequestError("No hay datos para actualizar");
    changes.updatedAt = new Date();
    const updated = await this.repository.update(objectId, changes);
    if (!updated) throw new NotFoundError("Autor no encontrado");
    return updated;
  }

  async delete(id: string): Promise<void> {
    const objectId = this.toId(id);
    const books = await getDb().collection("books").countDocuments({ authorId: objectId });
    if (books > 0) throw new BadRequestError("No se puede eliminar un autor que tiene libros asociados");
    if (!(await this.repository.delete(objectId))) throw new NotFoundError("Autor no encontrado");
  }

  private requireText(value: unknown, field: string): string {
    if (typeof value !== "string" || value.trim() === "") throw new BadRequestError(`El campo '${field}' es obligatorio`);
    return value.trim();
  }

  private validateBirthYear(value: unknown): void {
    if (value !== undefined && (!Number.isInteger(value) || (value as number) <= 0)) {
      throw new BadRequestError("birthYear debe ser un entero positivo");
    }
  }

  private toId(id: string): ObjectId {
    if (!ObjectId.isValid(id)) throw new BadRequestError("Id inválido");
    return new ObjectId(id);
  }
}
