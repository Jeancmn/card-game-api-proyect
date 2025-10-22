-- Script para crear vistas en el schema 'api' que apunten a las tablas en 'public'
-- Ejecuta esto en el SQL Editor de Supabase si no puedes cambiar a usar el schema público

-- Crear el schema api si no existe
CREATE SCHEMA IF NOT EXISTS api;

-- Crear vistas que apunten a las tablas públicas
CREATE OR REPLACE VIEW api.cities AS SELECT * FROM public.cities;
CREATE OR REPLACE VIEW api.card_types AS SELECT * FROM public.card_types;
CREATE OR REPLACE VIEW api.cards AS SELECT * FROM public.cards;

-- Dar permisos
GRANT USAGE ON SCHEMA api TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON api.cities TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON api.card_types TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON api.cards TO anon, authenticated;
