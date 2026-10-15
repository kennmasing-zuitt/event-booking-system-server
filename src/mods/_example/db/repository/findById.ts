import { PublicExample } from '../_example.types.js';
import { ExampleModel } from '../example.model.js';

export const findById = async (_id: string): Promise<PublicExample | null> => {
    return ExampleModel.findOne({ _id });
};
