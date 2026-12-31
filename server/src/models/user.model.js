import { DataTypes } from "sequelize";
import connection from "../config/database.js";
import bcrypt from "bcrypt";

const User = connection.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    role: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "participant",
        validate: {
            isIn: [["admin", "creator", "participant"]]
        }
    },
    creator_type: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
            isIn: [["individual", "organization"]]
        }
    },
    avatar: {
        type: DataTypes.STRING(500),
        allowNull: true
    },
    status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "active",
        validate: {
            isIn: [["active", "suspended"]]
        }
    }
}, {
    tableName: "users",
    timestamps: true,
    underscored: true

});


//========== HASH DE LA CONTRASEÑA ========== //


// Actualmente, el hash de las contraseñas se realiza mediante hooks del modelo.
// En el futuro, se podría trasladar esta lógica a la capa de servicios (services)
// para mejorar la separación de responsabilidades y tener un mayor control sobre el flujo de autenticación.


//cifrar al crear usuario
User.beforeCreate(async (user) => {
    const hashedPassword = await bcrypt.hash(user.password_hash, 10);
    user.password_hash = hashedPassword;
});

//cifrar cuando se modifica
User.beforeUpdate(async (user) => {
    if (user.changed("password_hash")) {
        const hashedPassword = await bcrypt.hash(user.password_hash, 10);
        user.password_hash = hashedPassword;
    }
});


export default User;