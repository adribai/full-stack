-- ============================================
-- DEVELOPMENT SEED DATA
-- ============================================

BEGIN;


-- ============================================
-- 01. USERS
-- ============================================

-- Development password: password
-- Only for local development and testing.

INSERT INTO users (
    username, email, password_hash, role, creator_type, status
)
VALUES
(
    'admin',
    'admin@example.com',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.',
    'admin', NULL, 'active'
),
(
    'alex_creator',
    'alex@example.com',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.',
    'creator', 'individual', 'active'
),
(
    'museum_studio',
    'museum@example.com',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.',
    'creator', 'organization', 'active'
),
(
    'lucia',
    'lucia@example.com',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.',
    'participant', NULL, 'active'
),
(
    'martin',
    'martin@example.com',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.',
    'participant', NULL, 'active'
),
(
    'sofia',
    'sofia@example.com',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.',
    'participant', NULL, 'suspended'
);


-- ============================================
-- 02. ALBUMS
-- ============================================

INSERT INTO albums (
    creator_id, title, description, cover_image,
    category, visibility, status, background_color,
    start_date, end_date, access_code, reward, rejection_reason
)
VALUES
(
    2,
    'Jurassic Collection',
    'Discover the fascinating world of dinosaurs.',
    '/images/albums/jurassic.webp',
    'Dinosaurs', 'public', 'published', '#657153',
    NULL, NULL, NULL, NULL, NULL
),
(
    3,
    'Wonders of the World',
    'Collect iconic monuments from around the world.',
    '/images/albums/wonders.webp',
    'Travel', 'public', 'published', '#D6B98C',
    CURRENT_TIMESTAMP - INTERVAL '1 day',
    CURRENT_TIMESTAMP + INTERVAL '30 days',
    NULL, 'Exclusive museum souvenir', NULL
),
(
    3,
    'The Solar System',
    'Explore planets and other celestial bodies.',
    '/images/albums/space.webp',
    'Science', 'private', 'published', '#222B45',
    NULL, NULL, 'SPACE2027', NULL, NULL
),
(
    2,
    'Ocean Explorers',
    'Discover creatures living beneath the ocean.',
    '/images/albums/ocean.webp',
    'Nature', 'public', 'draft', '#438FA3',
    NULL, NULL, NULL, NULL, NULL
),
(
    2,
    'Legendary Creatures',
    'A collection inspired by mythology and fantasy.',
    '/images/albums/fantasy.webp',
    'Fantasy', 'public', 'pending', '#8566A0',
    NULL, NULL, NULL, NULL, NULL
),
(
    3,
    'Ancient Civilizations',
    'Explore the history of ancient cultures.',
    '/images/albums/history.webp',
    'History', 'public', 'rejected', '#C49B63',
    NULL, NULL, NULL, NULL,
    'Please review the album description and images.'
);


-- ============================================
-- 03. STICKERS
-- ============================================

INSERT INTO stickers (
    album_id, number, title, description, image, rarity
)
VALUES

-- Jurassic Collection

(1, 1, 'Triceratops', 'A three-horned dinosaur.',
 '/images/stickers/triceratops.webp', 'common'),

(1, 2, 'Stegosaurus', 'Known for its back plates.',
 '/images/stickers/stegosaurus.webp', 'common'),

(1, 3, 'Diplodocus', 'A long-necked herbivore.',
 '/images/stickers/diplodocus.webp', 'common'),

(1, 4, 'Ankylosaurus', 'An armored dinosaur.',
 '/images/stickers/ankylosaurus.webp', 'common'),

(1, 5, 'Iguanodon', 'A prehistoric herbivore.',
 '/images/stickers/iguanodon.webp', 'common'),

(1, 6, 'Parasaurolophus', 'Known for its distinctive crest.',
 '/images/stickers/parasaurolophus.webp', 'common'),

(1, 7, 'Allosaurus', 'A Jurassic predator.',
 '/images/stickers/allosaurus.webp', 'common'),

(1, 8, 'Velociraptor', 'A small feathered predator.',
 '/images/stickers/velociraptor.webp', 'special'),

(1, 9, 'Spinosaurus', 'A dinosaur with a large sail.',
 '/images/stickers/spinosaurus.webp', 'special'),

(1, 10, 'Tyrannosaurus Rex', 'An iconic prehistoric predator.',
 '/images/stickers/trex.webp', 'exclusive'),


-- Wonders of the World

(2, 1, 'Eiffel Tower', 'Paris, France.',
 '/images/stickers/eiffel.webp', 'common'),

(2, 2, 'Colosseum', 'Rome, Italy.',
 '/images/stickers/colosseum.webp', 'common'),

(2, 3, 'Big Ben', 'London, United Kingdom.',
 '/images/stickers/big-ben.webp', 'common'),

(2, 4, 'Statue of Liberty', 'New York, USA.',
 '/images/stickers/liberty.webp', 'common'),

(2, 5, 'Sagrada Familia', 'Barcelona, Spain.',
 '/images/stickers/sagrada.webp', 'common'),

(2, 6, 'Sydney Opera House', 'Sydney, Australia.',
 '/images/stickers/sydney.webp', 'common'),

(2, 7, 'Acropolis', 'Athens, Greece.',
 '/images/stickers/acropolis.webp', 'common'),

(2, 8, 'Taj Mahal', 'Agra, India.',
 '/images/stickers/taj-mahal.webp', 'special'),

(2, 9, 'Machu Picchu', 'Cusco, Peru.',
 '/images/stickers/machu-picchu.webp', 'special'),

(2, 10, 'Great Pyramid of Giza', 'Giza, Egypt.',
 '/images/stickers/pyramid.webp', 'exclusive'),


-- The Solar System

(3, 1, 'Mercury', 'The closest planet to the Sun.',
 '/images/stickers/mercury.webp', 'common'),

(3, 2, 'Venus', 'The hottest planet.',
 '/images/stickers/venus.webp', 'common'),

(3, 3, 'Earth', 'Our home planet.',
 '/images/stickers/earth.webp', 'common'),

(3, 4, 'Mars', 'The red planet.',
 '/images/stickers/mars.webp', 'common'),

(3, 5, 'Uranus', 'An ice giant.',
 '/images/stickers/uranus.webp', 'common'),

(3, 6, 'Neptune', 'The outermost planet.',
 '/images/stickers/neptune.webp', 'common'),

(3, 7, 'Moon', 'The natural satellite of Earth.',
 '/images/stickers/moon.webp', 'common'),

(3, 8, 'Jupiter', 'The largest planet.',
 '/images/stickers/jupiter.webp', 'special'),

(3, 9, 'Saturn', 'Known for its rings.',
 '/images/stickers/saturn.webp', 'special'),

(3, 10, 'Sun', 'The star at the center of our solar system.',
 '/images/stickers/sun.webp', 'exclusive'),


-- Ocean Explorers (incomplete draft)

(4, 1, 'Clownfish', 'A colorful reef fish.',
 '/images/stickers/clownfish.webp', 'common'),

(4, 2, 'Sea Turtle', 'A marine reptile.',
 '/images/stickers/turtle.webp', 'common'),

(4, 3, 'Octopus', 'An intelligent marine animal.',
 '/images/stickers/octopus.webp', 'special'),


-- Legendary Creatures

(5, 1, 'Goblin', 'A mischievous creature.',
 '/images/stickers/goblin.webp', 'common'),

(5, 2, 'Fairy', 'A magical woodland creature.',
 '/images/stickers/fairy.webp', 'common'),

(5, 3, 'Troll', 'A creature from folklore.',
 '/images/stickers/troll.webp', 'common'),

(5, 4, 'Centaur', 'Half human and half horse.',
 '/images/stickers/centaur.webp', 'common'),

(5, 5, 'Mermaid', 'A mythical sea creature.',
 '/images/stickers/mermaid.webp', 'common'),

(5, 6, 'Minotaur', 'A creature from Greek mythology.',
 '/images/stickers/minotaur.webp', 'common'),

(5, 7, 'Cyclops', 'A one-eyed giant.',
 '/images/stickers/cyclops.webp', 'common'),

(5, 8, 'Griffin', 'Half eagle and half lion.',
 '/images/stickers/griffin.webp', 'special'),

(5, 9, 'Phoenix', 'A mythical bird of fire.',
 '/images/stickers/phoenix.webp', 'special'),

(5, 10, 'Dragon', 'A legendary magical creature.',
 '/images/stickers/dragon.webp', 'exclusive');


-- ============================================
-- 04. COLLECTIONS
-- ============================================

INSERT INTO collections (
    user_id, album_id, normal_packs, special_packs,
    last_reset_date, completed_at, reward_earned
)
VALUES

-- Lucia: Jurassic collection in progress
(4, 1, 1, 0, CURRENT_DATE, NULL, FALSE),

-- Lucia: Wonders collection in progress
(4, 2, 2, 1, CURRENT_DATE, NULL, FALSE),

-- Martin: Jurassic collection completed
(5, 1, 0, 0, CURRENT_DATE, CURRENT_TIMESTAMP, FALSE),

-- Martin: private album
(5, 3, 2, 0, CURRENT_DATE, NULL, FALSE),

-- Alex: individual creator collecting another creator's album
(2, 2, 1, 1, CURRENT_DATE, NULL, FALSE),

-- Sofia: collection belonging to a suspended user
(6, 1, 0, 0, CURRENT_DATE, NULL, FALSE),

-- Martin: completed campaign with reward
(5, 2, 0, 1, CURRENT_DATE, CURRENT_TIMESTAMP, TRUE);


-- ============================================
-- 05. COLLECTED STICKERS
-- ============================================

INSERT INTO collected_stickers (
    collection_id, sticker_id, quantity
)
VALUES

-- Lucia: Jurassic Collection (4/10)

(1, 1, 2),
(1, 2, 1),
(1, 4, 3),
(1, 8, 1),

-- Lucia: Wonders of the World (3/10)

(2, 11, 1),
(2, 13, 2),
(2, 18, 1),

-- Martin: Jurassic Collection (10/10)

(3, 1, 3),
(3, 2, 2),
(3, 3, 1),
(3, 4, 2),
(3, 5, 1),
(3, 6, 1),
(3, 7, 2),
(3, 8, 1),
(3, 9, 1),
(3, 10, 1),

-- Martin: The Solar System (0/10)
-- No collected stickers yet.

-- Alex: Wonders of the World (2/10)

(5, 11, 1),
(5, 19, 1),

-- Sofia: Jurassic Collection (2/10)

(6, 1, 1),
(6, 3, 2),

-- Martin: Wonders of the World (10/10)

(7, 11, 2),
(7, 12, 1),
(7, 13, 3),
(7, 14, 1),
(7, 15, 2),
(7, 16, 1),
(7, 17, 1),
(7, 18, 1),
(7, 19, 1),
(7, 20, 1);


-- ============================================
-- 06. PACK CODES
-- ============================================

INSERT INTO pack_codes (
    album_id, created_by, redeemed_by,
    code, status, redeemed_at
)
VALUES

-- Available codes

(1, 2, NULL, 'JURASSIC001', 'available', NULL),
(1, 2, NULL, 'JURASSIC002', 'available', NULL),
(2, 3, NULL, 'WONDERS001', 'available', NULL),
(3, 3, NULL, 'SOLAR001', 'available', NULL),

-- Redeemed codes

(2, 3, 4, 'WONDERS002', 'redeemed', CURRENT_TIMESTAMP),
(2, 3, 2, 'WONDERS003', 'redeemed', CURRENT_TIMESTAMP),
(2, 3, 5, 'WONDERS004', 'redeemed', CURRENT_TIMESTAMP),

-- Revoked code

(1, 2, NULL, 'JURASSIC003', 'revoked', NULL);


COMMIT;