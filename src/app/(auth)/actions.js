'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData) {
    const supabase = await createClient()

    const data = {
        email: formData.email,
        password: formData.password,
    }

    const { error } = await supabase.auth.signInWithPassword(data)

    if (error) {
        return { success: false, error: error.message }
    }

    // Wajib: Menghapus cache router Next.js agar UI Layout (seperti Navbar) 
    // langsung dirender ulang dengan status "sudah login".
    revalidatePath('/', 'layout')

    // Redirect ke beranda/dashboard setelah berhasil masuk
    redirect('/dashboard') // Atur ke URL yang dituju setelah login, contohnya /dashboard
}

export async function signup(formData) {
    const supabase = await createClient()

    // Kita sesuaikan dengan metadata jika ingin menyimpan nama pengguna juga
    const data = {
        email: formData.email,
        password: formData.password,
        options: {
            data: {
                full_name: formData.name || '',
            },
            // Hapus jika konfirmasi email diwajibkan di Supabase dashboard
            emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/callback`,
        },
    }

    const { error } = await supabase.auth.signUp(data)

    if (error) {
        return { success: false, error: error.message }
    }

    return { success: true, message: 'Harap periksa email Anda untuk verifikasi, atau jika konfirmasi email nonaktif, mari masuk ke aplikasi.' }
}

export async function logout() {
    const supabase = await createClient()
    await supabase.auth.signOut()

    // Wajib: Menghapus cache router Next.js saat logout
    revalidatePath('/', 'layout')

    redirect('/login')
}

export async function resetPassword(formData) {
    const supabase = await createClient()

    const email = formData.email

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/reset-password`,
    })

    if (error) {
        return { success: false, error: error.message }
    }

    return { success: true, message: 'Tautan reset password telah dikirim ke email Anda.' }
}
