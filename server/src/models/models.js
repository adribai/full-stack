/**
 * @file Centraliza los modelos de Sequelize y define
 * las relaciones entre las tablas de la base de datos.
 */

import User from "./user.model.js";
import Album from "./album.model.js";
import CollectedSticker from "./collectedSticker.model.js";
import Collection from "./collection.model.js";
import PackCode from "./packCode.model.js";
import Sticker from "./sticker.model.js";




//========== USER - ALBUM ==========//

User.hasMany(Album, { foreignKey: "creator_id", as: "createdAlbums", onDelete: "RESTRICT" });

Album.belongsTo(User, { foreignKey: "creator_id", as: "creator", onDelete: "RESTRICT" });


//========== USER - ALBUM (N:M) ==========//
User.belongsToMany(Album, { through: Collection, foreignKey: "user_id", otherKey: "album_id", as: "collectedAlbums", constraints: false });
Album.belongsToMany(User, { through: Collection, foreignKey: "album_id", otherKey: "user_id", as: "collectors", constraints: false });


//========== USER - COLLECTION ==========//

User.hasMany(Collection, { foreignKey: "user_id", as: "collections", onDelete: "RESTRICT" });

Collection.belongsTo(User, { foreignKey: "user_id", as: "user", onDelete: "RESTRICT" });



//========== ALBUM - STICKER ==========//

Album.hasMany(Sticker, { foreignKey: "album_id", as: "stickers", onDelete: "CASCADE" });

Sticker.belongsTo(Album, { foreignKey: "album_id", as: "album", onDelete: "CASCADE" });



//========== ALBUM - COLLECTION ==========//

Album.hasMany(Collection, { foreignKey: "album_id", as: "collections", onDelete: "RESTRICT" });

Collection.belongsTo(Album, { foreignKey: "album_id", as: "album", onDelete: "RESTRICT" });



//========== ALBUM - PACKCODE ==========//

Album.hasMany(PackCode, { foreignKey: "album_id", as: "packCodes", onDelete: "CASCADE" });

PackCode.belongsTo(Album, { foreignKey: "album_id", as: "album", onDelete: "CASCADE" });


//========== USER - PACKCODE ==========//

User.hasMany(PackCode, { foreignKey: "created_by", as: "createdPackCodes", onDelete: "RESTRICT" });

PackCode.belongsTo(User, { foreignKey: "created_by", as: "creator", onDelete: "RESTRICT" });

User.hasMany(PackCode, { foreignKey: "redeemed_by", as: "redeemedPackCodes", onDelete: "RESTRICT" });

PackCode.belongsTo(User, { foreignKey: "redeemed_by", as: "redeemer", onDelete: "RESTRICT" });




//========== COLLECTION - COLLECTEDSTICKER ==========//

Collection.hasMany(CollectedSticker, { foreignKey: "collection_id", as: "collectedStickers", onDelete: "CASCADE" });

CollectedSticker.belongsTo(Collection, { foreignKey: "collection_id", as: "collection", onDelete: "CASCADE" });



//========== COLLECTION - STICKER (N:M) ==========//
Collection.belongsToMany(Sticker, { through: CollectedSticker, foreignKey: "collection_id", otherKey: "sticker_id", as: "stickers", constraints: false });
Sticker.belongsToMany(Collection, { through: CollectedSticker, foreignKey: "sticker_id", otherKey: "collection_id", as: "collections", constraints: false });


//========== STICKER - COLLECTEDSTICKER ==========//

Sticker.hasMany(CollectedSticker, { foreignKey: "sticker_id", as: "collectedStickers", onDelete: "RESTRICT" });

CollectedSticker.belongsTo(Sticker, { foreignKey: "sticker_id", as: "sticker", onDelete: "RESTRICT" });



export {
    User,
    Album,
    Collection,
    Sticker,
    CollectedSticker,
    PackCode
};