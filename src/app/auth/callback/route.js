import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function GET(request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')

    // URL untuk redirect setelah login berhasil. Anda bisa mengubah ini.
    const next = searchParams.get('next') ?? '/dashboard'

    if (code) {
        const supabase = await createClient()

        // Menukar authorization code (PKCE) menjadi auth session
        const { error } = await supabase.auth.exchangeCodeForSession(code)

        if (!error) {
            // Jika berhasil, redirect ke halaman selanjutnya (misal /dashboard)
            return NextResponse.redirect(`${origin}${next}`)
        }
    }

    // Jika kode verifikasi invalid, kadaluarsa, dsb, kembalikan ke halaman login
    return NextResponse.redirect(`${origin}/login?error=Tautan verifikasi tidak valid atau telah kadaluarsa`)
}
