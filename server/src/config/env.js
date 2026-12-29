import "dotenv/config";

//========== VARIABLES OBLIGATORIAS ==========//

/**
 * Variables de entorno obligatorias para el funcionamiento
 * del sistema de autenticación.
 * @type {string[]}
 */

const REQUIRED = [
    "JWT_SECRET"
];

//========== VALIDACIÓN DE VARIABLES ==========//

/**
 * Valida las variables de entorno obligatorias y centraliza
 * la configuración de autenticación del backend.
 *
 * @returns {Object} Objeto con las variables de configuración.
 * @returns {string} returns.NODE_ENV - Entorno de ejecución.
 * @returns {string} returns.FRONTEND_URL - URL del frontend.
 * @returns {string} returns.JWT_SECRET - Clave secreta para los JWT.
 * @throws {Error} Si falta alguna variable de entorno obligatoria.
 */

const getEnv = () => {

    const missing = REQUIRED.filter((key) => !process.env[key]);

    if(missing.length > 0){
        throw new Error(
            `Faltan variables de entorno: ${missing.join(", ")}. Revisa tu .env`
        );
    }

    return {
        NODE_ENV: process.env.NODE_ENV || "development",
        FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
        JWT_SECCRET: process.env.JWT_SECCRET
    };
};

export const env = getEnv();