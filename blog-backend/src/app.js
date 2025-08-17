import express from 'express';
import cors from 'cors';
import postRoutes from './routes/post-routes.js';
import requestLogger from './middleware/request-logger.js';
import errorHandler from './middleware/error-handler.js';
import notFound from './middleware/not-found.js';

const app = express();

//Middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

//Routes
app.get('/health',(_req, res) => res.json({ status: 'ok'}));
app.use('/api/posts', postRoutes);

//Not Found + Error Handler
app.use(notFound);
app.use(errorHandler);

export default app;