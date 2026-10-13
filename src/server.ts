import { connectDB } from './core/loaders/connectToMongo.js';
import gracefulShutdown from './core/loaders/gracefulShutdown.js';
import startExpress from './core/loaders/startExpress.js';

// call a self-calling function to start the server
(async (): Promise<void> => {
    await connectDB();
    const server = startExpress();
    gracefulShutdown(server);
})();
