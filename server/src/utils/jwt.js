import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const TOKEN_EXPIRATION = "24h";


//========== GENERACIÓN DEL TOKEN ==========//

/**
 * Genera un token JWT asociado al identificador del usuario.
 *
 * @param {number} userId - Identificador del usuario.
 * @returns {string} Token JWT firmado.
 */


export const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        env.JWT_SECRET,
        { expiresIn: TOKEN_EXPIRATION }
    );
};

//========== VERIFICACIÓN DEL TOKEN ==========//

/**
 * Verifica la firma y la fecha de expiración de un token JWT.
 *
 * @param {string} token - Token JWT recibido.
 * @returns {Object} Información contenida en el token.
 * @throws {Error} Si el token es inválido o ha expirado.
 */

export const verifyToken = (token) => {
    return jwt.verify(token, env.JWT_SECRET);
};