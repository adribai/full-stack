import HttpError from "../utils/HttpError.js";



//========== RUTAS NO ENCONTRADAS ==========//
/**
 * Gestiona las peticiones a rutas que no existen.
 *
 * @param {Object} req - Petición HTTP.
 * @param {Object} res - Respuesta HTTP.
 * @param {Function} next - Siguiente middleware.
 */

const notFound = (req, res, next) => {
    next(new HttpError(404, "Ruta no encontrada"));
};


//========== GESTIÓN GLOBAL DE ERRORES ==========//
/**
 * Gestiona los errores producidos durante las peticiones HTTP.
 *
 * Centraliza las respuestas de error y evita exponer
 * información interna del servidor al cliente.
 *
 * @param {Error} error - Error producido durante la petición.
 * @param {import("express").Request} req - Petición HTTP.
 * @param {import("express").Response} res - Respuesta HTTP.
 * @param {import("express").NextFunction} next - Siguiente middleware.
 * @returns {void}
 */

const errorHandler = (error, req, res, next) => {

    // Delegar el error si la respuesta ya ha comenzado a enviarse.
    if (res.headersSent) {
        return next(error);
    }

    //========== ERRORES PERSONALIZADOS ==========//
    if (error instanceof HttpError) {
        return res.status(error.statusCode).json({
            message: error.message
        });
    }

    //========== ERRORES DE SEQUELIZE ==========//

    // Gestionar restricciones de unicidad.
    if (error.name === "SequelizeUniqueConstraintError") {
        return res.status(409).json({
            message: "No se ha podido completar la operación"
        });
    }


    // Gestionar errores de validación del modelo.
    if (error.name === "SequelizeValidationError") {
        return res.status(400).json({
            message: "Datos no válidos"
        });
    }

    // Gestionar restricciones de claves foráneas.
    if (error.name === "SequelizeForeignKeyConstraintError") {
        return res.status(409).json({
            message: "No se ha podido completar la operación"
        });
    }

    //========== ERRORES DE PETICIÓN ==========//
    
    // Gestionar peticiones con JSON incorrecto.
    if (error.type === "entity.parse.failed"){
        return res.status(400).json({
            message: "Petición no válida"
        });
    }
    
    
    
    //========== ERRORES INESPERADOS ==========//
    /*
    * Registramos información básica del error en el servidor
    * sin exponer consultas SQL, credenciales ni datos sensibles.
    */

    console.error("Error interno del servidor:", error.name);

    return res.status(500).json({
        message: "Error interno del servidor"
    });
};


export {

    notFound,
    errorHandler
};