import express from 'express';
import blogRoutes from './routes/blogRoutes.js';

const app = express();

app.use(express.json());

app.use('/posts',blogRoutes);

export default app;