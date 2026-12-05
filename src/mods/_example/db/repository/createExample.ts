import { CreateExampleData, ExampleDocument } from '../example.types.js';
import { ExampleModel } from '../example.model.js';

export const createExample = async (data: CreateExampleData): Promise<ExampleDocument> =>
    await ExampleModel.create(data);
