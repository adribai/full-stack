-- ============================================
-- DATABASE SCHEMA
-- ============================================


-- ============================================
-- 01. USERS
-- ============================================

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'participant',
    creator_type VARCHAR(20),
    avatar VARCHAR(500),
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT users_username_unique UNIQUE (username),
    CONSTRAINT users_email_unique UNIQUE (email),

    CONSTRAINT users_role_check
        CHECK (role IN ('admin', 'creator', 'participant')),

    CONSTRAINT users_creator_type_check
        CHECK (creator_type IN ('individual', 'organization')),

    CONSTRAINT users_status_check
        CHECK (status IN ('active', 'suspended')),

    CONSTRAINT users_role_creator_type_check
        CHECK (
            (role = 'creator' AND creator_type IS NOT NULL)
            OR
            (role <> 'creator' AND creator_type IS NULL)
        )
);

COMMENT ON TABLE users IS 'Stores user accounts and profiles';


-- ============================================
-- 02. ALBUMS
-- ============================================

CREATE TABLE albums (
    id SERIAL PRIMARY KEY,
    creator_id INTEGER NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    cover_image VARCHAR(500) NOT NULL,
    category VARCHAR(50) NOT NULL,
    visibility VARCHAR(20) NOT NULL DEFAULT 'public',
    status VARCHAR(20) NOT NULL DEFAULT 'draft',
    background_color VARCHAR(7),
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    access_code VARCHAR(50),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    reward TEXT,
    rejection_reason TEXT,

    CONSTRAINT albums_creator_id_fkey
        FOREIGN KEY (creator_id) REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT albums_access_code_unique UNIQUE (access_code),

    CONSTRAINT albums_visibility_check
        CHECK (visibility IN ('public', 'private')),

    CONSTRAINT albums_status_check
        CHECK (status IN (
            'draft',
            'pending',
            'rejected',
            'published',
            'suspended',
            'archived'
        )),

    CONSTRAINT albums_dates_check
        CHECK (end_date > start_date),

    CONSTRAINT albums_access_code_check
        CHECK (visibility = 'public' OR access_code IS NOT NULL)
);

COMMENT ON TABLE albums IS 'Stores albums, settings and moderation information';


-- ============================================
-- 03. STICKERS
-- ============================================

CREATE TABLE stickers (
    id SERIAL PRIMARY KEY,
    album_id INTEGER NOT NULL,
    number INTEGER NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    image VARCHAR(500) NOT NULL,
    rarity VARCHAR(20) NOT NULL DEFAULT 'common',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT stickers_album_id_fkey
        FOREIGN KEY (album_id) REFERENCES albums(id)
        ON DELETE CASCADE,

    CONSTRAINT stickers_album_number_unique
        UNIQUE (album_id, number),

    CONSTRAINT stickers_number_check
        CHECK (number > 0),

    CONSTRAINT stickers_rarity_check
        CHECK (rarity IN ('common', 'special', 'exclusive'))
);

COMMENT ON TABLE stickers IS 'Stores stickers belonging to albums';


-- ============================================
-- 04. COLLECTIONS
-- ============================================

CREATE TABLE collections (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    album_id INTEGER NOT NULL,
    normal_packs INTEGER NOT NULL DEFAULT 2,
    special_packs INTEGER NOT NULL DEFAULT 0,
    last_reset_date DATE NOT NULL DEFAULT CURRENT_DATE,
    completed_at TIMESTAMPTZ,
    reward_earned BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT collections_user_id_fkey
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT collections_album_id_fkey
        FOREIGN KEY (album_id) REFERENCES albums(id)
        ON DELETE RESTRICT,

    CONSTRAINT collections_user_album_unique
        UNIQUE (user_id, album_id),

    CONSTRAINT collections_normal_packs_check
        CHECK (normal_packs BETWEEN 0 AND 2),

    CONSTRAINT collections_special_packs_check
        CHECK (special_packs >= 0)
);

COMMENT ON TABLE collections IS 'Stores user album collections and pack balances';


-- ============================================
-- 05. COLLECTED STICKERS
-- ============================================

CREATE TABLE collected_stickers (
    collection_id INTEGER NOT NULL,
    sticker_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT collected_stickers_pkey
        PRIMARY KEY (collection_id, sticker_id),

    CONSTRAINT collected_stickers_collection_id_fkey
        FOREIGN KEY (collection_id) REFERENCES collections(id)
        ON DELETE CASCADE,

    CONSTRAINT collected_stickers_sticker_id_fkey
        FOREIGN KEY (sticker_id) REFERENCES stickers(id)
        ON DELETE RESTRICT,

    CONSTRAINT collected_stickers_quantity_check
        CHECK (quantity > 0)
);

COMMENT ON TABLE collected_stickers IS 'Stores collected stickers and their quantities';


-- ============================================
-- 06. PACK CODES
-- ============================================

CREATE TABLE pack_codes (
    id SERIAL PRIMARY KEY,
    album_id INTEGER NOT NULL,
    created_by INTEGER NOT NULL,
    redeemed_by INTEGER,
    code VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'available',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    redeemed_at TIMESTAMPTZ,

    CONSTRAINT pack_codes_album_id_fkey
        FOREIGN KEY (album_id) REFERENCES albums(id)
        ON DELETE CASCADE,

    CONSTRAINT pack_codes_created_by_fkey
        FOREIGN KEY (created_by) REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT pack_codes_redeemed_by_fkey
        FOREIGN KEY (redeemed_by) REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT pack_codes_code_unique UNIQUE (code),

    CONSTRAINT pack_codes_status_check
        CHECK (status IN ('available', 'redeemed', 'revoked'))
);

COMMENT ON TABLE pack_codes IS 'Stores redeemable special pack codes';