import { Router } from 'express';
import { EXAMPLE_PATHS } from '../routes/paths.js';
import { exampleController } from './controllers/index.js';
import { ExampleInput } from './dto/example.dto.js';
import { validate } from '../../../../core/middleware/validate.js';

export const exampleRouter = Router();

exampleRouter.post(
    EXAMPLE_PATHS.createExample,
    validate(ExampleInput),
    exampleController.createExample,
);
exampleRouter.get(EXAMPLE_PATHS.readExample, exampleController.readExample);
exampleRouter.post(EXAMPLE_PATHS.updateExample, exampleController.updateExample);
exampleRouter.post(EXAMPLE_PATHS.deleteExample, exampleController.deleteExample);
