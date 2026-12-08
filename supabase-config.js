const SUPABASE_CONFIG = {
  url: "YOUR_SUPABASE_PROJECT_URL",
  anonKey: "YOUR_SUPABASE_ANON_KEY",
  storageBucket: "portfolio-media"
};
let supabaseClient = null;
if (typeof window !== "undefined" && window.supabase && SUPABASE_CONFIG.url.startsWith("https://") && SUPABASE_CONFIG.anonKey !== "YOUR_SUPABASE_ANON_KEY") {
  supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
}