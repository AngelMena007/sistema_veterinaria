import mongoose from "mongoose";

const conectarBD = async () => {
    try {
        await mongoose.connect(proccess.env.MONGO_URL)
        console.log("MongoDB conectado correctamente")
    } catch (error) {
        console.error("Error al conectar a MongoDB:", error)
        throw error;
    }
}

export default conectarBD;