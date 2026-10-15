import { createExample } from './createExample.js';
import { deleteExample } from './deleteExample.js';
import { findById } from './findById.js';
import { readExample } from './readExample.example.js';
import { updateExample } from './updateExample.js';

export const exampleRepository = {
    createExample,
    readExample,
    updateExample,
    deleteExample,
    findById,
};
