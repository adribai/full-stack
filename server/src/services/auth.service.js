import bcrypt from "bcrypt";
import HttpError from "../utils/HttpError.js";
import { generateToken } from "../utils/jwt.js";

// TODO: Activar cuando esté disponible el repository.
// import userRepository from "../repositories/user.repository.js";


//========== FUNCIONES AUXILIARES ==========//

/**
 * Devuelve los datos del usuario sin información sensible.
 *
 * @param {Object} user - Usuario recuperado de la base de datos.
 * @returns {Object} Datos del usuario sin contraseña.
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
 * Valida los datos recibidos, comprueba los roles permitidos
 * y verifica que no existan usuarios duplicados.
 *
 * @async
 * @param {Object} data - Datos de registro.
 * @param {string} data.username - Nombre de usuario.
 * @param {string} data.email - Correo electrónico.
 * @param {string} data.password - Contraseña.
 * @param {string} data.passwordRepeat - Confirmación de contraseña.
 * @param {string} [data.role="participant"] - Rol del usuario.
 * @param {string|null} [data.creator_type] - Tipo de creador.
 * @returns {Promise<Object>} Usuario registrado sin contraseña.
 * @throws {HttpError} Si no se puede completar el registro.
 */
const register = async (data = {}) => {

    const {
        username,
        email,
        password,
        passwordRepeat,
        role = "participant",
        creator_type = null
    } = data ?? {};


    //========== VALIDACIÓN DE DATOS ==========//

    // Comprobar los campos obligatorios.
    if (
        typeof username !== "string" || !username.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password ||
        typeof passwordRepeat !== "string" || !passwordRepeat
    ) {
        throw new HttpError(400, "Datos incompletos o no válidos");
    }

    // Normalizar los datos.
    const normalizedUsername = username.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // Validar la longitud del nombre de usuario.
    if (normalizedUsername.length > 50) {
        throw new HttpError(400, "El nombre de usuario es demasiado largo");
    }

    // Validar el formato y la longitud del email.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        !emailRegex.test(normalizedEmail) ||
        normalizedEmail.length > 255
    ) {
        throw new HttpError(400, "Email no válido");
    }

    // Validar la longitud mínima de la contraseña.
    if (password.length < 8) {
        throw new HttpError(
            400,
            "La contraseña debe tener al menos 8 caracteres"
        );
    }

    // Comprobar que la contraseña no supera el límite de bcrypt.
    if (Buffer.byteLength(password, "utf8") > 72) {
        throw new HttpError(400, "La contraseña es demasiado larga");
    }

    // Comprobar que ambas contraseñas coinciden.
    if (password !== passwordRepeat) {
        throw new HttpError(400, "Las contraseñas no coinciden");
    }

    // Comprobar los roles permitidos en el registro público.
    if (!["participant", "creator"].includes(role)) {
        throw new HttpError(400, "Rol no válido");
    }

    // Validar el tipo de creador.
    if (
        role === "creator" &&
        !["individual", "organization"].includes(creator_type)
    ) {
        throw new HttpError(400, "Tipo de creador no válido");
    }


    //========== COMPROBACIÓN DE DUPLICADOS ==========//

    // Comprobar si existe un usuario con el mismo email.
    const existingEmail = await userRepository.findByEmail(normalizedEmail);

    // Comprobar si existe un usuario con el mismo username.
    const existingUsername = await userRepository.findByUsername(normalizedUsername);

    /*
     * Utilizamos un mensaje genérico para evitar revelar
     * qué dato está asociado a una cuenta existente.
     */
    if (existingEmail || existingUsername) {
        throw new HttpError(409, "No se ha podido completar el registro");
    }


    //========== CREACIÓN DEL USUARIO ==========//

    /*
     * El hook beforeCreate del modelo User se encargará
     * de hashear la contraseña antes de almacenarla.
     *
     * La confirmación de contraseña solo se utiliza para
     * validar el registro y no se almacena en la base de datos.
     */
    const user = await userRepository.create({
        username: normalizedUsername,
        email: normalizedEmail,
        password_hash: password,
        role,
        creator_type: role === "creator" ? creator_type : null
    });

    return sanitizeUser(user);
};


//========== LOGIN ==========//

/**
 * Autentica a un usuario mediante su email y contraseña.
 *
 * Comprueba las credenciales y el estado de la cuenta.
 * Si son válidos, genera un token JWT de autenticación.
 *
 * @async
 * @param {Object} data - Datos de inicio de sesión.
 * @param {string} data.email - Correo electrónico.
 * @param {string} data.password - Contraseña.
 * @returns {Promise<{user: Object, token: string}>}
 * Usuario autenticado y token JWT.
 * @throws {HttpError} Si no se puede autenticar al usuario.
 */
const login = async (data = {}) => {

    const { email, password } = data ?? {};


    //========== VALIDACIÓN DE DATOS ==========//

    // Comprobar los campos obligatorios.
    if (
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password
    ) {
        throw new HttpError(400, "Datos incompletos o no válidos");
    }

    // Normalizar el email.
    const normalizedEmail = email.trim().toLowerCase();

    // Evitar contraseñas que superen el límite de bcrypt.
    if (Buffer.byteLength(password, "utf8") > 72) {
        throw new HttpError(401, "Credenciales incorrectas");
    }


    //========== COMPROBACIÓN DE CREDENCIALES ==========//

    // Buscar al usuario mediante su email.
    const user = await userRepository.findByEmail(normalizedEmail);

    // Comprobar si existe el usuario.
    if (!user) {
        throw new HttpError(401, "Credenciales incorrectas");
    }

    // Comparar la contraseña con el hash almacenado.
    const compare = await bcrypt.compare(password, user.password_hash);

    if (!compare) {
        throw new HttpError(401, "Credenciales incorrectas");
    }

    // Comprobar que la cuenta está activa.
    if (user.status !== "active") {
        throw new HttpError(403, "No se ha podido iniciar sesión");
    }


    //========== GENERACIÓN DEL TOKEN ==========//

    const token = generateToken(user.id);

    /*
     * Devolvemos los datos del usuario y el token al controller.
     * El controller almacenará el token en una cookie HttpOnly.
     */
    return {
        user: sanitizeUser(user),
        token
    };
};


//========== EXPORTACIONES ==========//

export default {
    register,
    login
};