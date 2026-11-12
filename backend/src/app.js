import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    token: process.env.JWT_SECRET_TOKEN
}))

app.use(express.json())

app.get('/', (req, res) => {
    res.json({
        mensaje: "API REST de SmartVet funcionando correctamente por Ángel Mena"
    })
})

export default app;