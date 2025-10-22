import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('SUPABASE_URL and SUPABASE_ANON_KEY must be defined in environment variables');
}

// Usar el schema 'api' si está configurado en Supabase
export const supabase = createClient(supabaseUrl, supabaseKey, {
  db: {
    schema: 'api'
  }
});

export default supabase;
