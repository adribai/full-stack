// repositories/user.repository.js
import User from "../models/user.model.js"; // ajusta la ruta si hace falta

const safe = { exclude: ["password_hash"] };

const create = (data) => User.create(data);

const findById = (id) => User.findByPk(id, { attributes: safe });

const findAll = (filters = {}) =>
    User.findAll({ where: filters, attributes: safe });

// Incluye password_hash: úsalo para el login
const findByEmail = (email) => User.findOne({ where: { email } });

const findByUsername = (username) =>
    User.findOne({ where: { username }, attributes: safe });

// Usa la instancia para que se ejecute el hook beforeUpdate
const update = async (id, data) => {
    const user = await User.findByPk(id);
    return user ? user.update(data) : null;
};

export default {
    create,
    findById,
    findAll,
    findByEmail,
    findByUsername,
    update
};