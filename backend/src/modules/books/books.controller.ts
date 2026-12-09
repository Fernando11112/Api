import { Request, Response } from "express";
import { BookService } from "./books.service";

export class BooksController {
    private readonly service = new BookService();

    create = async (req: Request, res: Response): Promise<void> => {
        const book = await this.service.create(req.body);
        res.status(201).json(book);
    };

    findAll = async (_req: Request, res: Response): Promise<void> => {
        const books = await this.service.findAll();
        res.status(200).json(books);
    };

    findById = async (req: Request, res: Response): Promise<void> => {
        const book = await this.service.findById(req.params.id as string);
        res.status(200).json(book);
    };

    update = async (req: Request, res: Response): Promise<void> => {
        const book = await this.service.update(
            req.params.id as string,
            req.body
        );
        res.status(200).json(book);
    };

    delete = async (req: Request, res: Response): Promise<void> => {
        await this.service.delete(req.params.id as string);
        res.status(204).send();
    };
}