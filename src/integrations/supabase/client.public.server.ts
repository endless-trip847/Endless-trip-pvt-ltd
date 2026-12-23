/**
 * Public server Supabase client.
 *
 * Journal reads use the publishable key so public blog_posts stay behind RLS.
 * The service role is reserved for inquiry inserts.
 */

import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

function createSupabasePublicServerClient() {
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    const missing = [
      ...(!SUPABASE_URL ? ["SUPABASE_URL"] : []),
      ...(!SUPABASE_PUBLISHABLE_KEY ? ["SUPABASE_PUBLISHABLE_KEY"] : []),
    ];
    throw new Error(`Missing Supabase environment variable(s): ${missing.join(", ")}.`);
  }

  return createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      storage: undefined,
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

let client: ReturnType<typeof createSupabasePublicServerClient> | undefined;

export const supabasePublic = new Proxy({} as ReturnType<typeof createSupabasePublicServerClient>, {
  get(_, prop, receiver) {
    if (!client) client = createSupabasePublicServerClient();
    return Reflect.get(client, prop, receiver);
  },
});
