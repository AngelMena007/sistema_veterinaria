import Usuario from "../models/Usuario"
import generarToken from "../utils/generarToken"

const registrarUsuario = async(req, res) => {
    try{
        const {nombre, correo, password} = req.body;

        if (!nombre || !correo || !password) {
            return res.status(400).json({
                mensaje: "Todos los campos son obligatorios"
            })
        }

        const existeUsuario = await Usuario.findOne({
            correo: correo.trim().toLowerCase()
        })

        if (existeUsuario) {
            return res.status(409).json({
                mensaje: "El correo ya está registrado"
            })
        }
    }
}