import HttpError from "../utils/HttpError.js";

//========== AUTORIZACIÓN POR ROLES ==========//

/**
 * Restringe el acceso a una ruta según los roles permitidos.
 *
 * Debe ejecutarse después del middleware de autenticación.
 *
 * @param {...string} allowedRoles - Roles autorizados.
 * @returns {import("express").RequestHandler}
 */

export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {

        // Comprobar que el usuario está autenticado.
        if (!req.user) {
            return next(new HttpError(401, "Usuario no autenticado"));
        }

        // Comprobar que el rol del usuario está autorizado.
        if (!allowedRoles.includes(req.user.role)) {
            return next(new HttpError(403, "No tienes permisos"));
        }

        next();
    };
};