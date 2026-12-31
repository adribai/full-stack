
/**
 * Clase personalizada para representar errores HTTP.
 * Permite asociar un mensaje de error con un código de estado HTTP.
 */

class HttpError extends Error {


    /**
   * Crea una instancia de HttpError.
   *
   * @param {number} statusCode - Código de estado HTTP.
   * @param {string} message - Mensaje descriptivo del error.
   */

    constructor(statusCode, message) {
        super(message);
        this.name = "HttpError";
        this.statusCode = statusCode;
    }
}

export default HttpError;