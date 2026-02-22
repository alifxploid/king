import { createServerClient } from "@supabase/ssr"
import { NextResponse } from "next/server"

export async function proxy(request) {
    let supabaseResponse = NextResponse.next({
        request,
    })

    // Membuat klien supabase-ssr di dalam proxy.
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        {
            cookieOptions: { name: 'blazopos-auth-token' },
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                    // Menyimpan cookie yang diperbarui dari Supabase ke request
                    cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))

                    supabaseResponse = NextResponse.next({
                        request,
                    })

                    // Menerapkan cookie yang diperbarui ke response HTTP
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    // Memanggil getUser untuk mereset dan memverifikasi token auth
    const {
        data: { user },
    } = await supabase.auth.getUser()

    const isAuthRoute = request.nextUrl.pathname.startsWith('/login') ||
        request.nextUrl.pathname.startsWith('/register') ||
        request.nextUrl.pathname.startsWith('/forgot-password')

    // Logika Proteksi Sidebar/Admin:
    // Jika user belum login dan mengakses rute selain auth atau public
    if (
        !user &&
        !isAuthRoute &&
        // Tambahkan whitelist path public di sini jika diperlukan
        request.nextUrl.pathname !== '/'
    ) {
        const url = request.nextUrl.clone()
        url.pathname = '/login'
        return NextResponse.redirect(url)
    }

    // Jika user sudah login tapi mencoba mengakses halaman login/register
    // Redirect ke halaman dashboard atau index
    if (user && isAuthRoute) {
        const url = request.nextUrl.clone()
        url.pathname = '/dashboard' // sesuaikan nanti
        return NextResponse.redirect(url)
    }

    return supabaseResponse
}

export const config = {
    matcher: [
        /*
         * Match semua request paths kecuali:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - images - .svg, .png, .jpg, .jpeg, .gif, .webp
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}
