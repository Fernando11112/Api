import { Request, Response } from "express";
import { AuthorService } from "./authors.service";
/*/

“La petición entra por la ruta correspondiente.
 La ruta llama al controller, el controller recibe los datos y delega la operación al service.
  El service contiene la lógica de negocio y utiliza el repository para comunicarse con MongoDB.
 Finalmente, la respuesta vuelve al cliente.”
 /*/
export class AuthorsController {
    private readonly service = new AuthorService();

    create = async (req: Request, res: Response): Promise<void> => {
        const author = await this.service.create(req.body);
        res.status(201).json(author);
    };

    findAll = async (_req: Request, res: Response): Promise<void> => {
        const authors = await this.service.findAll();
        res.status(200).json(authors);
    };

    findById = async (req: Request, res: Response): Promise<void> => {
        const author = await this.service.findById(req.params.id as string);
        res.status(200).json(author);
    };

    update = async (req: Request, res: Response): Promise<void> => {
        const author = await this.service.update(
            req.params.id as string,
            req.body
        );
        res.status(200).json(author);
    };

    delete = async (req: Request, res: Response): Promise<void> => {
        await this.service.delete(req.params.id as string);
        res.status(204).send();
    };
}