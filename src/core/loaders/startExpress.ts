import { env } from '../config/env.js';
import { logger } from '../logger.js';
import { createApp } from './app.js';

export default function startExpress() {
    const app = createApp();

    app.listen(env.PORT, () => {
        logger.info(`Server listening on port ${env.PORT} [${env.NODE_ENV}]`);
    });
}
