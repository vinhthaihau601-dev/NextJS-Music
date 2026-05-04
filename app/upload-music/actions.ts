'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function handleUploadAction(formData: FormData) {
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

