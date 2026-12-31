import { verifyToken } from "../utils/jwt.js";
import HttpError from "../utils/HttpError.js";

// TODO: Activar cuando esté disponible el repository de usuarios.
// import { findById } from "../repositories/user.repository.js";


//========== AUTENTICACIÓN ==========//

/**
 * Verifica la identidad del usuario mediante el token JWT
 * almacenado en las cookies de la petición.
 *
 * Comprueba que el usuario existe y que su cuenta está activa
 * antes de permitir el acceso a una ruta protegida.
 *
 * @param {import("express").Request} req - Petición HTTP.
 * @param {import("express").Response} res - Respuesta HTTP.
 * @param {import("express").NextFunction} next - Siguiente middleware.
 * @returns {Promise<void>}
 */


export const isAuthenticated = async (req, res, next) => {
    try {
        // Obtener el token de la cookie.
        const token = req.cookies.token;

        if (!token) {
            throw new HttpError(401, "Usuario no autenticado");
        }

        // Verificar el token y recuperar su contenido.
        let payload;

        try {
            payload = verifyToken(token);
        } catch (error) {
            throw new HttpError(401, "Token inválido o expirado");
        }

        // Buscar al usuario en la base de datos
        const user = await findById(payload.id);

        if (!user) {
            throw new HttpError(401, "Usuario no encontrado");
        }

        // Comprobar el estado de la cuenta
        if (user.status !== "active") {
            throw new HttpError(403, "Cuenta suspendida");
        }

        /*
         * Guardamos los datos del usuario autenticado en req.user
         * para que los siguientes middlewares y controllers puedan
         * identificarlo y comprobar sus permisos, excluyendo datos
         * sensibles como password_hash.
         */
        req.user = {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
            creator_type: user.creator_type,
            status: user.status
        };

        next();

    } catch (error) {
        next(error);
    }
};