import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js'
import errorMiddleware from "./middlewares/errorMiddleware.js"
import swaggerUi from "swagger-ui-express"
import swaggerSpec from "./config/swagger.js"
import usuarioRoutes from "./routes/usuarioRoutes.js"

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

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
)

app.use("/api/auth", authRoutes)

app.use("/api/usuarios", usuarioRoutes)

app.use((req, res) => {
    res.status(401).json({
        mensaje: "Ruta no encontrada"
    })
})

app.use(errorMiddleware)

export default app;