'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'

export async function login(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        console.error("Lỗi đăng nhập:", error.message)
        return { error: error.message }
    }

    // Đăng nhập thành công, chuyển hướng về trang danh sách nhạc
    redirect('/list-songs')
}

export async function loginWithMagicLink(formData: FormData) {
    const supabase = await createClient()
    const email = formData.get('email') as string

    const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
            // Đường dẫn quay lại sau khi nhấn link trong mail
            emailRedirectTo: 'https://dpr-thaian.vercel.app/api/auth/callback',
        },
    })

    if (error) return { error: error.message }
    return { message: "Hãy kiểm tra Email để nhận link đăng nhập!" }
}

export async function signInWithGoogle() {
    const supabase = await createClient()
    const origin = (await headers()).get('origin')

    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: `${origin}/api/auth/callback`, // Đường dẫn xử lý sau khi log Google xong
        },
    })

    if (error) {
        console.error(error)
        return { error: error.message }
    }

    if (data.url) {
        redirect(data.url) // Chuyển hướng sang trang chọn tài khoản Google
    }
}

// 2. Đăng ký bằng Email (Cần xác nhận mail)
export async function signUp(formData: FormData) {
    const supabase = await createClient()
    const origin = (await headers()).get('origin')
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    // Hàm signUp này mặc định sẽ gửi 1 email xác nhận (Magic Link)
    const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            // Sau khi click link trong mail, họ sẽ được đá về đây để xử lý session
            emailRedirectTo: `${origin}/api/auth/callback`,
        },
    })

    if (error) {
        if (error.message === 'Invalid login credentials') {
            return { error: 'Email hoặc mật khẩu không chính xác. Vui lòng thử lại!' }
        }
        return { error: error.message }
    }

    return { success: true, message: "Một liên kết xác nhận đã được gửi đến Gmail của bạn!" }
}