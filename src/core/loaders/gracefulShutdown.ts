import type { Server } from 'node:http';
import { logger } from '../logger.js';
import { disconnectDB } from './connectToMongo.js';

export default function gracefulShutdown(server: Server): void {
    let shuttingDown = false;

    function shutdown(signal: string) {
        if (shuttingDown) return; // ignore a second Ctrl+C while closing
        shuttingDown = true;
        logger.info(`${signal} received, shutting down`);

        // 1. Stop accepting new requests; wait for in-flight ones to finish
        server.close(async () => {
            // 2. Close the database connection
            await disconnectDB();
            logger.info('Shutdown complete');
            // 3. Exit cleanly
            process.exit(0);
        });

        // Safety net: force exit if something hangs (e.g. a stuck keep-alive connection)
        setTimeout(() => {
            logger.error('Forced shutdown after timeout');
            process.exit(1);
        }, 10_000).unref();
    }

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));

    process.on('unhandledRejection', (reason) => {
        logger.error('Unhandled promise rejection', { reason: String(reason) });
        shutdown('unhandledRejection');
    });
}
