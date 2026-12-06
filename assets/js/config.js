// ---------------------------------------------------------------------------
// Accounts, progress sync and newsletter signups use Supabase (free tier).
// Paste your project's values here (see README, "Turn on accounts").
// Both values are safe to publish: they are public keys, and the database is
// protected by the row-level security rules in supabase/schema.sql.
// Leave them empty and the site still works: progress is saved in the browser.
// ---------------------------------------------------------------------------
export default {
  supabaseUrl: "https://aocwlzurdnqdxgyeskjt.supabase.co",      // e.g. "https://abcdefghijklm.supabase.co"
  supabaseKey: "sb_publishable_whcaCYLEtC_cRIe3ZeMTLw_9koEl18e",      // the "publishable" key (sb_publishable_...) or legacy "anon" key
};
