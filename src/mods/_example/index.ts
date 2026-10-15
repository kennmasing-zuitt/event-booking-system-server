import { AppModule } from '../../shared/shared.types.js';
import { EXAMPLE_BASE } from './rest/routes/paths.js';
import { exampleRouter as exampleRouterV1 } from './rest/v1/example.routes.js';

export const exampleModule: AppModule = {
    name: 'example',
    basePath: `${EXAMPLE_BASE}`,
    routers: {
        v1: exampleRouterV1,
    },
};
