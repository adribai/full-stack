import authService from "../services/auth.service.js";
import { env } from "../config/env.js";

//========== CONFIGURACIÓN DE COOKIES ==========//
const COOKIE_NAME = "token";

const COOKIES_OPTIONS = {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/"
};

const COOKIE_MAX_AGE = 24 * 60 * 60 * 1000;

//========== REGISTRO ==========//

/**
 * Registra un nuevo usuario en la plataforma.
 *
 * @param {import("express").Request} req - Petición HTTP.
 * @param {import("express").Response} res - Respuesta HTTP.
 * @param {import("express").NextFunction} next - Siguiente middleware.
 * @returns {Promise<void>}
 */

const register = async (req, res, next) => {
    try {
        const user = await authService.register(req.body);

        res.status(201).json({
            message: "Usuario resgistrado correctamente",
            user
        });

    } catch (error) {
        next(error);
    }
};

//========== LOGIN ==========//

/**
 * Autentica al usuario y establece la cookie de autenticación.
 *
 * @param {import("express").Request} req - Petición HTTP.
 * @param {import("express").Response} res - Respuesta HTTP.
 * @param {import("express").NextFunction} next - Siguiente middleware.
 * @returns {Promise<void>}
 */

const login = async (req, res, next) => {
    try {
        const { user, token } = await authService.login(req.body);


        /*
         * Almacenamos el JWT en una cookie HttpOnly para evitar
         * que pueda ser leído directamente desde JavaScript.
         */
        res.cookie(COOKIE_NAME, token, {
            ...COOKIES_OPTIONS,
            maxAge: COOKIE_MAX_AGE
        });

        res.status(200).json({
            message: "Sesión iniciada correctamente",
            user
        });

    } catch (error) {
        next(error);
    }
}

//========== LOGOUT ==========//
/**
 * Cierra la sesión eliminando la cookie de autenticación.
 *
 * @param {import("express").Request} req - Petición HTTP.
 * @param {import("express").Response} res - Respuesta HTTP.
 * @param {import("express").NextFunction} next - Siguiente middleware.
 * @returns {void}
 */

const logout = (req, res, next) => {
    try {
        res.clearCookie(COOKIE_NAME, COOKIES_OPTIONS);

        res.status(200).json({
            message: "Sesión cerrada correctamente"
        });

    } catch (error) {
        next(error);
    }

};


//========== USUARIO AUTENTICADO ==========//
/**
 * Devuelve los datos del usuario autenticado.
 * Requiere la ejecución previa del middleware isAuthenticated.
 *
 * @param {import("express").Request} req - Petición HTTP.
 * @param {import("express").Response} res - Respuesta HTTP.
 * @param {import("express").NextFunction} next - Siguiente middleware.
 * @returns {void}
 */

const getMe = (req, res, next) => {
    try {
        res.status(200).json({
            user: req.user
        });

    } catch (error) {
        next(error);
    }
};



export {
    register,
    login,
    logout,
    getMe

};