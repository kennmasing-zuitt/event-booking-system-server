import { env } from '../config/env';
import { logger } from '../logger';
import { createApp } from './app';

export default function startExpress() {
    const app = createApp();

    app.listen(env.PORT, () => {
        logger.info(`Server listening on port ${env.PORT} [${env.NODE_ENV}]`);
    });
}
