import prisma from '../prisma/client';
import { Request, Response } from 'express';

class SplitController {
    async getAllSplits(req: Request, res: Response) {
        try {
            const splits = await prisma.split.findMany({ include: { exercises: true } });
            res.status(200).json(splits);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching splits', error });
        }
    }

    async createSplit(req: Request, res: Response) {
        try {
            const { name } = req.body;
            const split = await prisma.split.create({ data: { name } });
            res.status(201).json(split);
        } catch (error) {
            res.status(400).json({ message: 'Error creating split', error });
        }
    }

    async deleteSplit(req: Request, res: Response) {
        try {
            const splitId = parseInt(req.params.splitId);
            await prisma.split.delete({ where: { id: splitId } });
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: 'Error deleting split', error });
        }
    }
}

export default SplitController;
