import { versionPrefix } from '../../../../core/config/api.js';

export const EXAMPLE_BASE = '/example';

// Router paths, relative to the module base
export const EXAMPLE_PATHS = {
    collection: '/',
    item: '/:id',
} as const;

// Full v1 addresses, for tests and clients of this module
export const EXAMPLE_URLS = {
    collection: `${versionPrefix('v1')}${EXAMPLE_BASE}`,
} as const;

export const exampleUrl = (id: string) => `${EXAMPLE_URLS.collection}/${id}`;
