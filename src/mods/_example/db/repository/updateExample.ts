import { PublicExample, UpdateExampleData } from '../_example.types.js';
import { ExampleModel } from '../example.model.js';

export const updateExample = async ({
    _id,
    firstName,
    lastName,
}: UpdateExampleData): Promise<PublicExample | null> => {
    return ExampleModel.findOneAndUpdate(
        {
            _id,
        },
        {
            $set: {
                firstName,
                lastName,
            },
        },
        { returnDocument: 'after' },
    );
};
