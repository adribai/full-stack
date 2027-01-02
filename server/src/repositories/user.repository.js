/**
 * @file Gestiona las operaciones de acceso a la base
 * de datos relacionadas con los usuarios.
 */

import { User } from "../models/models.js";


//========== CONFIGURACIÓN ==========//

const SAFE_ATTRIBUTES = {

    exclude: ["password_hash"]

};

const PUBLIC_ATTRIBUTES = [
    "id",
    "username",
    "avatar",
    "creator_type"

];

//========== FUNCIONES AUXILIARES ==========//

/**
 * Elimina el hash de la contraseña de los datos devueltos.
 *
 * @param {Object} user - Instancia del modelo User.
 * @returns {Object} Datos del usuario sin contraseña.
 */

const sanitizeUser = (user) => {
    const { password_hash, ...safeUser } = user.toJSON();
    return safeUser;
};


//========== CREATE ==========//
/**
 * Crea un nuevo usuario en la base de datos.
 *
 * @param {Object} data - Datos del usuario.
 * @returns {Promise<Object>} Usuario creado sin contraseña.
 */

const create = async (data) => {
    const user = await User.create(data);
    return sanitizeUser(user);
};


//========== READ ==========//
/**
 * Busca un usuario mediante su identificador.
 *
 * @param {number} id - Identificador del usuario.
 * @returns {Promise<Object|null>} Usuario encontrado o null.
 */


const findById = (id) => {
    return User.findByPk(id, {
        attributes: SAFE_ATTRIBUTES,
        raw: true

    });

};

/**
 * Busca un usuario y devuelve únicamente los datos
 * disponibles en su perfil público.
 *
 * @param {number} id - Identificador del usuario.
 * @returns {Promise<Object|null>} Perfil público o null.
 */

const findPublicProfileById = (id) => {
    return User.findOne({
        where: {
            id,
            role: "creator",
            status: "active"
        },
        attributes: PUBLIC_ATTRIBUTES,
        raw: true
    });
};



/**
 * Obtiene todos los usuarios que coinciden con los filtros.
 *
 * @param {Object} [filters={}] - Filtros de búsqueda.
 * @returns {Promise<Object[]>} Lista de usuarios.
 */

const findAll = (filters = {}) => {
    return User.findAll({
        where: filters,
        attributes: SAFE_ATTRIBUTES,
        raw: true
    });
};

/**
 * Busca un usuario mediante su correo electrónico.
 *
 * @param {string} email - Correo electrónico.
 * @returns {Promise<Object|null>} Usuario encontrado o null.
 */

const findByEmail = (email) => {
    return User.findOne({
        where: { email },
        attributes: SAFE_ATTRIBUTES,
        raw: true
    });
};

/**
 * Busca un usuario incluyendo el hash de su contraseña.
 * Uso exclusivo para el proceso de autenticación.
 *
 * @param {string} email - Correo electrónico.
 * @returns {Promise<Object|null>} Usuario encontrado o null.
 */
const findByEmailWithPassword = (email) => {
    return User.findOne({
        where: { email },
        raw: true
    });
};


/**
 * Busca un usuario mediante su nombre de usuario.
 *
 * @param {string} username - Nombre de usuario.
 * @returns {Promise<Object|null>} Usuario encontrado o null.
 */
const findByUsername = (username) => {
    return User.findOne({
        where: { username },
        attributes: SAFE_ATTRIBUTES,
        raw: true
    });
};

//========== UPDATE ==========//
/**
 * Actualiza los datos de un usuario existente.
 *
 * @param {number} id - Identificador del usuario.
 * @param {Object} data - Datos que se desean actualizar.
 * @returns {Promise<Object|null>} Usuario actualizado o null.
 */

const update = async (id, data) => {
    // Usa la instancia para que se ejecute el hook beforeUpdate
    const user = await User.findByPk(id);

    if (!user) {
        return null;
    }
    await user.update(data);
    return sanitizeUser(user);

};

/**
 * Actualiza el estado de la cuenta de un usuario.
 *
 * @param {number} id - Identificador del usuario.
 * @param {string} status - Nuevo estado de la cuenta.
 * @returns {Promise<Object|null>} Usuario actualizado o null.
 */

const updateStatus = (id, status) => {
    return update(id, { status });
};

//========== DELETE ==========//

/**
 * Elimina definitivamente un usuario de la base de datos.
 *
 * @param {number} id - Identificador del usuario.
 * @param {Object} [options={}] - Opciones adicionales de Sequelize.
 * @returns {Promise<number>} Número de usuarios eliminados.
 */

const deleteById = (id, options = {}) => {
    return User.destroy({
        ...options,
        where: { id }
    });
};

export default {
    create,
    findById,
    findPublicProfileById,
    findAll,
    findByEmail,
    findByEmailWithPassword,
    findByUsername,
    update,
    updateStatus,
    deleteById
};