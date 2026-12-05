import { Router } from 'express';
import { EXAMPLE_PATHS } from '../routes/paths.js';
import { exampleController } from './controllers/index.js';
import { ExampleIdParams, ExampleInput, UpdateExampleInput } from './dto/example.dto.js';
import { validate } from '../../../../core/middleware/validate.js';

export const exampleRouter = Router();

exampleRouter.get(EXAMPLE_PATHS.collection, exampleController.readExample);
exampleRouter.post(
    EXAMPLE_PATHS.collection,
    validate(ExampleInput),
    exampleController.createExample,
);
exampleRouter.get(
    EXAMPLE_PATHS.item,
    validate(ExampleIdParams, 'params'),
    exampleController.readExampleById,
);
exampleRouter.patch(
    EXAMPLE_PATHS.item,
    validate(ExampleIdParams, 'params'),
    validate(UpdateExampleInput),
    exampleController.updateExample,
);
exampleRouter.delete(
    EXAMPLE_PATHS.item,
    validate(ExampleIdParams, 'params'),
    exampleController.deleteExample,
);
