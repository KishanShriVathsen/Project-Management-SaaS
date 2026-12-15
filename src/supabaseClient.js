import { createClient } from "@supabase/supabase-js"; //creates a connection between your React application and Supabase.

const supabaseUrl=import.meta.env.VITE_SUPABASE_URL; //reads environment variables from your Vite project.(env file)
const supabaseKey=import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase=createClient(
    supabaseUrl,
    supabaseKey
);