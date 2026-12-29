import bcrypt from "bcrypt";
import HttpError from "../utils/HttpError.js";
import { generateToken } from "../utils/jwt.js";


// TODO: Importar las funciones cuando esté disponible el repository.
// import { findByEmail, findByUsername, create } from "../repositories/user.repository.js";




//========== FUNCIONES AUXILIARES ==========//

/**
 * Selecciona los datos del usuario que pueden compartirse
 * sin exponer información sensible.
 *
 * @param {Object} user - Usuario recuperado de la base de datos.
 * @returns {Object} Datos públicos del usuario.
 */
const sanitizeUser = (user) => {
    return {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        creator_type: user.creator_type,
        avatar: user.avatar,
        status: user.status
    };
};



//========== REGISTRO ==========//

/**
 * Registra un nuevo usuario en la plataforma.
 *
 * Valida los datos recibidos, comprueba que no existen usuarios
 * duplicados y crea una nueva cuenta mediante el repository.
 *
 * @param {Object} data - Datos de registro.
 * @param {string} data.username - Nombre de usuario.
 * @param {string} data.email - Correo electrónico.
 * @param {string} data.password - Contraseña.
 * @param {string} [data.role="participant"] - Rol del usuario.
 * @param {string} [data.creator_type] - Tipo de creador.
 * @param {string} [data.avatar] - Imagen de perfil.
 * @returns {Promise<Object>} Usuario registrado sin datos sensibles.
 * @throws {HttpError} Si los datos son inválidos o ya existe el usuario.
 */

export const register = async (data) => {

    const {
        username,
        email,
        password,
        role = "participant",
        creator_type = null,
        avatar = null
    } = data;

    //========== VALIDACIÓN DE DATOS ==========//

    // Comprobar los campos obligatorios.
    if (
        typeof username !== "string" || !username.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password
    ) {
        throw new HttpError(400, "Los campos obligatorios no son válidos");
    }

    // Normalizar los datos.
    const normalizedUsername = username.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // Comprobar la longitud del nombre de usuario.
    if (normalizedUsername.length > 50) {
        throw new HttpError(400, "El nombre de usuario es demasiado largo");
    }

    // Comprobar el formato y la longitud del email.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail) || normalizedEmail.length > 255) {
        throw new HttpError(400, "El email no es válido");
    }

    // Comprobar la longitud de la contraseña.
    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
        throw new HttpError(400, "La contraseña debe tener al menos 8 caracteres y no superar los 72 bytes");
    }

    // Comprobar que el rol está permitido en el registro público.
    if (!["participant", "creator"].includes(role)) {
        throw new HttpError(400, "El rol seleccionado no es válido");
    }

    // Validar el tipo de creador según el rol.
    if (
        role === "creator" &&
        !["individual", "organization"].includes(creator_type)
    ) {
        throw new HttpError(400, "Debes seleccionar un tipo de creador válido");
    }

    if (role === "participant" && creator_type !== null) {
        throw new HttpError(400, "Un participante no puede tener un tipo de creador");
    }

    // Validar la imagen de perfil si se proporciona.
    if (avatar !== null && (typeof avatar !== "string" || avatar.length > 500)) {
        throw new HttpError(400, "El avatar no es válido");
    }

    //========== COMPROBACIÓN DE DUPLICADOS ==========//

    const existingEmail = await findByEmail(normalizedEmail);

    if (existingEmail) {
        throw new HttpError(409, "El email ya está registrado");
    }

    const existingUsername = await findByUsername(normalizedUsername);

    if (existingUsername) {
        throw new HttpError(409, "El nombre de usuario ya está registrado");
    }


    //========== CREACIÓN DEL USUARIO ==========//

    /*
     * Enviamos la contraseña al modelo mediante el repository.
     * El hook beforeCreate del modelo User se encargará de
     * hashearla antes de almacenarla en la base de datos.
     */
    const user = await create({
        username: normalizedUsername,
        email: normalizedEmail,
        password_hash: password,
        role,
        creator_type,
        avatar
    });

    return sanitizeUser(user);
};

