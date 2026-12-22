
const SUPABASE_URL = "https://hwjnbarfisywuexmtxsi.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_u4csiPNjchSQstjX_zkQpg_VNlCiEyL";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("VENDORA Supabase connection initialized!");
