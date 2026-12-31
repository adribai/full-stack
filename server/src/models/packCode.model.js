import { DataTypes } from "sequelize";
import connection from "../config/database.js";

const PackCode = connection.define("PackCode", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    created_by: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    redeemed_by: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    code: {
        type: DataTypes.STRING(20),
        allowNull: false,
    },
    status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "available"
    },
    redeemed_at: {
        type: timestamps
    }    
}, {
    tableName: "pack_codes",
    timestamps: true,
    underscored: true
});

export default PackCode;