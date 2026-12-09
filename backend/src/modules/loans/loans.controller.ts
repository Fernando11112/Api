import { Request, Response } from "express";
import { LoanService } from "./loans.service";

export class LoansController {
    private readonly service = new LoanService();

    create = async (req: Request, res: Response): Promise<void> => {
        const loan = await this.service.create(req.body);
        res.status(201).json(loan);
    };

    findAll = async (_req: Request, res: Response): Promise<void> => {
        const loans = await this.service.findAll();
        res.status(200).json(loans);
    };

    findById = async (req: Request, res: Response): Promise<void> => {
        const loan = await this.service.findById(req.params.id as string);
        res.status(200).json(loan);
    };

    update = async (req: Request, res: Response): Promise<void> => {
        const loan = await this.service.update(req.params.id as string, req.body);
        res.status(200).json(loan);
    };

    delete = async (req: Request, res: Response): Promise<void> => {
        await this.service.delete(req.params.id as string);
        res.status(204).send();
    };
}