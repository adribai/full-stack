import { DataTypes } from "sequelize";
import connection from "../config/database.js";

const CollectedSticker = connection.define("CollectedSticker", {
    collection_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
    },
    sticker_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    }
}, {
    tableName: "collected_stickers",
    timestamps: true,
    underscored: true
});

export default CollectedSticker;