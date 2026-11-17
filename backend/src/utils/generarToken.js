import jwt from 'jsonwebtoken'

const generarToken = (usuario) => {
    return jwt.sign({
        rol: usuario.rol
    },
    process.env.JWT_SECRET_TOKEN,
    {
        subject: usuario._id.toString(),
        expiresIn: process.env.JWT_EXPIRES_IN || "1h",
        algorithm: "H256"
    }
)
}

export default generarToken