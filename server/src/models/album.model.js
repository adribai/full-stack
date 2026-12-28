import { DataTypes } from "sequelize";
import connection from "../config/database.js";

const Album = connection.define("Album", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    creator_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    cover_image: {
        type: DataTypes.STRING(500),
        allowNull: false
    },
    category: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    visibility: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "public",
        validate: {
            isIn: [["public", "private"]]
        }
    },
    status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "draft",
        validate: {
            isIn: [[
                "draft",
                "pending",
                "rejected",
                "published",
                "suspended",
                "archived"
            ]]
        }
    },
    background_color: {
        type: DataTypes.STRING(7),
        allowNull: true
    },
    start_date: {
        type: DataTypes.DATE,
        allowNull: true
    },
    end_date: {
        type: DataTypes.DATE,
        allowNull: true
    },
    access_code: {
        type: DataTypes.STRING(50),
        allowNull: true,
        unique: true
    },
    reward: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    rejection_reason: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: "albums",
    timestamps: true,
    underscored: true
});

export default Album;