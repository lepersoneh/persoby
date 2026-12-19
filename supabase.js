
const SUPABASE_URL = "https://gjlyzeilxnyoqdjqxdnd.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_2Cae71MhhMPibUS2_3Kk4g_PkEhUsxr";

window.persobySupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("Persoby connected to Supabase!");
