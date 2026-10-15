import { versionPrefix } from '../../../../core/config/api.js';

export const EXAMPLE_BASE = '/example';

export const EXAMPLE_PATHS = {
    createExample: '/createExample',
    readExample: '/readExample',
    updateExample: '/updateExample',
    deleteExample: '/deleteExample',
} as const;

export const EXAMPLE_URLS = {
    createExample: `${versionPrefix('v1')}${EXAMPLE_BASE}${EXAMPLE_PATHS.createExample}`,
    readExample: `${versionPrefix('v1')}${EXAMPLE_BASE}${EXAMPLE_PATHS.readExample}`,
    updateExample: `${versionPrefix('v1')}${EXAMPLE_BASE}${EXAMPLE_PATHS.updateExample}`,
    deleteExample: `${versionPrefix('v1')}${EXAMPLE_BASE}${EXAMPLE_PATHS.deleteExample}`,
} as const;
