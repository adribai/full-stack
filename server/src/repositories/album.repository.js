

import Album from "../models/album.model.js"; // ajusta la ruta si hace falta

const create = (data) => Album.create(data);

const findById = (id) => Album.findByPk(id);

// Para el panel del admin; filters puede ser { status, category, visibility }
const findAll = (filters = {}) =>
    Album.findAll({
        where: filters,
        order: [["createdAt", "DESC"]]
    });

// Lo que puede ver cualquier usuario
const findPublicPublished = () =>
    Album.findAll({
        where: { visibility: "public", status: "published" },
        attributes: { exclude: ["access_code", "rejection_reason"] },
        order: [["createdAt", "DESC"]]
    });

const findByCreatorId = (creator_id) => findAll({ creator_id });

const findByAccessCode = (access_code) =>
    Album.findOne({ where: { access_code } });

const update = async (id, data) => {
    const album = await Album.findByPk(id);
    return album ? album.update(data) : null;
};

// Devuelve el número de filas borradas (0 o 1)
const remove = (id) => Album.destroy({ where: { id } });

export default {
    create,
    findById,
    findAll,
    findPublicPublished,
    findByCreatorId,
    findByAccessCode,
    update,
    remove
};