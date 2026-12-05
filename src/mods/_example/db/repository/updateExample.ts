import { PublicExample, UpdateExampleData } from '../example.types.js';
import { ExampleModel } from '../example.model.js';

// Sets only the fields in data. Returns null when no record has this id.
export const updateExample = async (
    _id: string,
    data: UpdateExampleData,
): Promise<PublicExample | null> => {
    return ExampleModel.findOneAndUpdate({ _id }, { $set: data }, { returnDocument: 'after' });
};
