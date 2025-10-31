import prisma from '../prisma/client';
import { Request, Response } from 'express';

class ExerciseController {
    async getExercisesBySplit(req: Request, res: Response) {
        try {
            const splitId = parseInt(req.params.splitId);
            const exercises = await prisma.exercise.findMany({ where: { splitId } });
            res.status(200).json(exercises);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching exercises', error });
        }
    }

    async addExerciseToSplit(req: Request, res: Response) {
        try {
            const splitId = parseInt(req.params.splitId);
            const { name, sets, reps, weight, comment } = req.body;
            const exercise = await prisma.exercise.create({
                data: { name, sets, reps, weight, splitId, comment }
            });
            res.status(201).json(exercise);
        } catch (error) {
            res.status(400).json({ message: 'Error adding exercise', error });
        }
    }

    async deleteExercise(req: Request, res: Response) {
        try {
            const exerciseId = parseInt(req.params.exerciseId);
            await prisma.exercise.delete({ where: { id: exerciseId } });
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: 'Error deleting exercise', error });
        }
    }

    async updateExercise(req: Request, res: Response) {
        try {
            const exerciseId = parseInt(req.params.exerciseId);
            const { name, sets, reps, weight, comment } = req.body;
            const updated = await prisma.exercise.update({
                where: { id: exerciseId },
                data: { name, sets, reps, weight, comment }
            });
            res.status(200).json(updated);
        } catch (error) {
            res.status(400).json({ message: 'Error updating exercise', error });
        }
    }
}

export default ExerciseController;
