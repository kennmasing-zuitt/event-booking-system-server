import { connectDB } from './core/loaders/connectToMongo.js';
import startExpress from './core/loaders/startExpress.js';

// call a self-calling function to start the server
(async (): Promise<void> => {
    await connectDB();
    startExpress();
})();
