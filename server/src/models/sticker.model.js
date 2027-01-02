import { DataTypes } from "sequelize";
import connection from "../config/database.js";

const Sticker = connection.define("Sticker", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    album_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    number: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    image: {
        type: DataTypes.STRING(500),
        allowNull: false
    },
    rarity: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "common",
        validate: {
            isIn: [["common", "special", "exclusive"]]
        }
    }

}, {
    tableName: "stickers",
    timestamps: true,
    underscored: true
});

export default Sticker;