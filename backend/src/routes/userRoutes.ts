// defines the API endpoints (URLs) for splits and exersices 
import { Router } from 'express';
// Make sure the file exists at ../controllers/splitController.ts and the casing matches exactly.
// If your file is named 'splitcontroller.ts' or 'SplitController.ts', update the import accordingly.
import SplitController from '../controllers/splitController';
import ExerciseController from '../controllers/exerciseController';

const router = Router();
const splitController = new SplitController();
const exerciseController = new ExerciseController();

export function setMvpRoutes(app: Router) {
    // Splits
    app.get('/splits', splitController.getAllSplits.bind(splitController));
    app.post('/splits', splitController.createSplit.bind(splitController));
    app.delete('/splits/:splitId', splitController.deleteSplit.bind(splitController));
    // Exercises
    app.get('/splits/:splitId/exercises', exerciseController.getExercisesBySplit.bind(exerciseController));
    app.post('/splits/:splitId/exercises', exerciseController.addExerciseToSplit.bind(exerciseController));
    app.delete('/exercises/:exerciseId', exerciseController.deleteExercise.bind(exerciseController));
    // Update an exercise
    app.put('/exercises/:exerciseId', exerciseController.updateExercise.bind(exerciseController));
}