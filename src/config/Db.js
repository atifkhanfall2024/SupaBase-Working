require("dotenv").config();

async function loadSupabase() {
    const { createClient } = await import('@supabase/supabase-js');

    const supabase = createClient(
        process.env.Project_Url,
        process.env.Api_key
    );

    return supabase;
}

module.exports = loadSupabase();
