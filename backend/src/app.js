import Express from 'express';
import cors from 'cors';

const app = Express();

app.use(cors({
    origin: 'http://localhost:5173',
    token: process.env.JWT_SECRET_TOKEN
}))