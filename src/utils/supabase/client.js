import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
    // Gunakan createBrowserClient untuk memastikan klien ini
    // berjalan optimal dan singleton di browser
    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        {
            cookieOptions: { name: 'blazopos-auth-token' }
        }
    )
}
