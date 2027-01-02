/**
 * @file Gestiona las operaciones de acceso a la base
 * de datos relacionadas con los álbumes.
 */

import Album from "../models/models.js";


//========== CONFIGURACIÓN ==========//

const PUBLIC_ATTRIBUTES = {

    exclude: ["access_code", "rejection_reason"]

};


//========== CREATE ==========//

/**
 * Crea un nuevo álbum en la base de datos.
 *
 * @param {Object} data - Datos del álbum.
 * @returns {Promise<Object>} Álbum creado.
 */

const create = async (data) => {

    const album = await Album.create(data);
    return album.toJSON();
};



//========== READ ==========//
/**
 * Busca un álbum mediante su identificador.
 *
 * @param {number} id - Identificador del álbum.
 * @returns {Promise<Object|null>} Álbum encontrado o null.
 */


const findById = (id) => {
    return Album.findByPk(id, {
        raw: true
    });

};

/**
 * Busca un álbum público y publicado mediante su identificador.
 *
 * @param {number} id - Identificador del álbum.
 * @returns {Promise<Object|null>} Álbum público o null.
 */

const findPublicById = (id) => {
    return Album.findOne({
        where: {
            id,
            visibility: "public",
            status: "published"
        },
        attributes: PUBLIC_ATTRIBUTES,
        raw: true
    });
};

/**
 * Obtiene todos los álbumes que coinciden con los filtros.
 *
 * @param {Object} [filters={}] - Filtros de búsqueda.
 * @returns {Promise<Object[]>} Lista de álbumes.
 */

// Para el panel del admin; filters puede ser { status, category, visibility }
const findAll = (filters = {}) => {
    return Album.findAll({
        where: filters,
        order: [["createdAt", "DESC"]],
        raw: true
    });
};

/**
 * Obtiene los álbumes públicos y publicados
 * que coinciden con los filtros indicados.
 *
 * @param {Object} [filters={}] - Filtros de búsqueda.
 * @returns {Promise<Object[]>} Lista de álbumes públicos.
 */

// Lo que puede ver cualquier usuario
const findPublicPublished = (filters = {}) => {

    return Album.findAll({
        where: {
            ...filters,
            visibility: "public",
            status: "published"
        },
        attributes: PUBLIC_ATTRIBUTES,
        order: [["createdAt", "DESC"]],
        raw: true
    });
};




/**
* Obtiene los álbumes creados por un usuario.
*
* @param {number} creatorId - Identificador del creador.
* @returns {Promise<Object[]>} Lista de álbumes.
*/


const findByCreatorId = (creatorId) => {

    return findAll({
        creator_id: creatorId
    });
};


/**
 * Busca un álbum privado y publicado mediante
 * su código de acceso.
 *
 * @param {string} accessCode - Código de acceso al álbum.
 * @returns {Promise<Object|null>} Álbum encontrado o null.
 */
const findByAccessCode = (accessCode) => {

    return Album.findOne({
        where: {
            access_code: accessCode,
            visibility: "private",
            status: "published"
        },
        raw: true
    });
};

//========== UPDATE ==========//

/**
 * Actualiza los datos de un álbum existente.
 *
 * @param {number} id - Identificador del álbum.
 * @param {Object} data - Datos que se desean actualizar.
 * @returns {Promise<Object|null>} Álbum actualizado o null.
 */

const update = async (id, data) => {
    const album = await Album.findByPk(id);
    if (!album) {
        return null;
    }

    await album.update(data);
    return album.toJSON();
};

/**
 * Actualiza el estado de un álbum.
 *
 * @param {number} id - Identificador del álbum.
 * @param {string} status - Nuevo estado del álbum.
 * @param {string|null} [rejectionReason=null] - Motivo del rechazo.
 * @returns {Promise<Object|null>} Álbum actualizado o null.
 */

const updateStatus = (id, status, rejectionReason = null) => {
    return update(id, {
        status,
        rejection_reason: rejectionReason
    });
};


//========== DELETE ==========//

/**
 * Elimina definitivamente un álbum de la base de datos.
 *
 * @param {number} id - Identificador del álbum.
 * @param {Object} [options={}] - Opciones adicionales de Sequelize.
 * @returns {Promise<number>} Número de álbumes eliminados.
 */

// Devuelve el número de filas borradas (0 o 1)
const deleteById = (id, options = {}) => {

    return Album.destroy({
        ...options,
        where: { id }
    });
};

export default {
    create,
    findById,
    findPublicById,
    findAll,
    findPublicPublished,
    findByCreatorId,
    findByAccessCode,
    update,
    updateStatus,
    deleteById
};