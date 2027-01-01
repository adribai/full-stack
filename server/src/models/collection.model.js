import { DataTypes } from "sequelize";
import connection from "../config/database.js";

const Collection = connection.define("Collection", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    album_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    normal_packs: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 2
    },
    special_packs: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    last_reset_date: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: CURRENT_DATE
    },
    completed_at: {
        type: timestamps
    },
    reward_earned: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }    
}, {
    tableName: "collections",
    timestamps: true,
    underscored: true
});

export default Collection;