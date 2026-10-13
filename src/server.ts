import { connectDB } from './core/loaders/connectToMongo';
import startExpress from './core/loaders/startExpress';

// call a self-calling function to start the server
(async (): Promise<void> => {
    await connectDB();
    startExpress();
})();
