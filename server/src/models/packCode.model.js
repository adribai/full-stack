import { DataTypes } from "sequelize";
import connection from "../config/database.js";

const PackCode = connection.define("PackCode", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    album_id: {
        type: DataTypes.INTEGER,
        allowNull: false

    },
    created_by: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    redeemed_by: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    code: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true
    },
    status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "available"
    },
    redeemed_at: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    tableName: "pack_codes",
    timestamps: true,
    underscored: true
});

export default PackCode;