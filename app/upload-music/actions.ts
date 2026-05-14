'use server';

import { createClient } from '@/utils/supabase/client';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function handleUploadAction(formData: FormData) {
    const supabase = await createClient()

    // Kiểm tra user
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
        return { error: "Bạn phải đăng nhập để thực hiện tính năng này!" }
    }

    try {
        const res = await fetch("http://localhost:3000/api/songs", {
            method: "POST",
            body: formData,
        });

        if (!res.ok) throw new Error("Upload failed");

        // Logic Server thực hiện sau khi thành công
        revalidatePath('/list-songs');
    } catch (error) {
        console.error("Upload error:", error);
        return { error: "Không thể upload nhạc" };
    }

    // Redirect nên để ngoài try-catch hoặc xử lý khéo léo
    redirect('/list-songs');
}

