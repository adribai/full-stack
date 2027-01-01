

//========== COMPROBACIÓN DE PROPIEDAD ==========//

/**
 * Comprueba si el usuario es propietario de un recurso.
 *
 * @param {Object} user - Usuario autenticado.
 * @param {number} user.id - Identificador del usuario.
 * @param {number} ownerId - Identificador del propietario del recurso.
 * @returns {boolean} Indica si el usuario es el propietario.
 */

export const isOwner = (user, ownerId) => {
    return user.id === ownerId;
};



//========== COMPROBACIÓN DE PERMISOS ==========//

/**
 * Comprueba si el usuario es propietario del recurso
 * o tiene el rol de administrador.
 *
 * @param {Object} user - Usuario autenticado.
 * @param {number} user.id - Identificador del usuario.
 * @param {string} user.role - Rol del usuario.
 * @param {number} ownerId - Identificador del propietario del recurso.
 * @returns {boolean} Indica si el usuario es propietario o administrador.
 */

export const isOwnerOrAdmin = (user, ownerId) => {
    return user.role === "admin" || isOwner(user, ownerId);
};