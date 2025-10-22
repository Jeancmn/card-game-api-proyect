-- Cards & Cards Database Schema
-- Para Supabase (PostgreSQL)

-- Tabla de Ciudades
CREATE TABLE IF NOT EXISTS cities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Tipos de Cartas
CREATE TABLE IF NOT EXISTS card_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    element VARCHAR(50), -- air, earth, fire, water, etc.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Cartas
CREATE TABLE IF NOT EXISTS cards (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    card_type_id INTEGER NOT NULL REFERENCES card_types(id) ON DELETE RESTRICT,
    power_level INTEGER NOT NULL CHECK (power_level >= 0 AND power_level <= 10000),
    city_id INTEGER NOT NULL REFERENCES cities(id) ON DELETE RESTRICT,
    image_url TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_card_name UNIQUE (name)
);

-- Índices para mejorar el rendimiento
CREATE INDEX idx_cards_type ON cards(card_type_id);
CREATE INDEX idx_cards_city ON cards(city_id);
CREATE INDEX idx_cards_power ON cards(power_level);

-- Función para actualizar el campo updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para actualizar updated_at
CREATE TRIGGER update_cities_updated_at BEFORE UPDATE ON cities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_card_types_updated_at BEFORE UPDATE ON card_types
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cards_updated_at BEFORE UPDATE ON cards
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Datos de ejemplo para Ciudades
INSERT INTO cities (name, description) VALUES
    ('Nueva York', 'Ciudad del poder y la ambición'),
    ('Tokio', 'Centro de tecnología y tradición'),
    ('Londres', 'Cuna de la magia ancestral'),
    ('París', 'Ciudad del arte y la elegancia'),
    ('El Cairo', 'Portal a los misterios antiguos')
ON CONFLICT (name) DO NOTHING;

-- Datos de ejemplo para Tipos de Cartas
INSERT INTO card_types (name, element, description) VALUES
    ('Fuego', 'fire', 'Cartas de ataque directo y poder destructivo'),
    ('Agua', 'water', 'Cartas de defensa y control'),
    ('Tierra', 'earth', 'Cartas de resistencia y firmeza'),
    ('Aire', 'air', 'Cartas de velocidad y agilidad'),
    ('Luz', 'light', 'Cartas de curación y protección'),
    ('Oscuridad', 'dark', 'Cartas de poder oculto y maldiciones')
ON CONFLICT (name) DO NOTHING;

-- Datos de ejemplo para Cartas
INSERT INTO cards (name, card_type_id, power_level, city_id, image_url, description) VALUES
    ('Dragón de Fuego', 1, 8500, 1, 'https://example.com/dragon-fire.jpg', 'Un dragón ancestral que domina las llamas'),
    ('Guardián del Océano', 2, 7200, 2, 'https://example.com/ocean-guardian.jpg', 'Protector de los mares profundos'),
    ('Titán de Roca', 3, 9000, 3, 'https://example.com/rock-titan.jpg', 'Gigante de piedra invencible'),
    ('Fénix del Viento', 4, 7800, 4, 'https://example.com/wind-phoenix.jpg', 'Ave legendaria de velocidad suprema'),
    ('Ángel de la Luz', 5, 8200, 5, 'https://example.com/light-angel.jpg', 'Ser celestial de poder curativo')
ON CONFLICT (name) DO NOTHING;
