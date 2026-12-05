import { env } from '../core/config/env.js';
import { AppModule } from '../shared/shared.types.js';
import { exampleModule } from './_example/index.js';
import { authModule } from './auth/index.js';

// The example module is a pattern to copy, not a feature: it is mounted only for tests.
export const mods: AppModule[] = [...(env.isTest ? [exampleModule] : []), authModule];
