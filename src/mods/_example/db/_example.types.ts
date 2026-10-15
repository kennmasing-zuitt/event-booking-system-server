import { InferSchemaType, Require_id, Types } from 'mongoose';
import { ExampleModel, ExampleSchema } from './example.model.js';

export type Example = Require_id<InferSchemaType<typeof ExampleSchema>>;

export type ExampleDocument = InstanceType<typeof ExampleModel>;

export type CreateExampleData = Pick<Example, 'firstName' | 'lastName'>;

export type UpdateExampleData = Pick<Example, 'firstName' | 'lastName'> & { _id: string };

export type PublicExample = Example & { _id: Types.ObjectId };
