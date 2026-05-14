import { prisma } from "@/app/lib/prisma";
import { createClient } from '@supabase/supabase-js';
import "dotenv/config";
import { NextResponse } from "next/server";

// 1. API GET: Lấy danh sách bài hát hoặc theo ID
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    try {
        if (id) {
            const song = await prisma.song.findUnique({
                where: { id: id },
            });

            if (!song) {
                return NextResponse.json({ error: "Không tìm thấy bài hát" }, { status: 404 });
            }
            return NextResponse.json(song);
        }

        const songs = await prisma.song.findMany({
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json(songs);
    } catch {
        return NextResponse.json({ error: "Lỗi kết nối Database" }, { status: 500 });
    }
}

// 2. API POST: Nhận FormData -> Upload S3 -> Lưu Prisma
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    process.env.SUPABASE_SERVICE_ROLE_KEY || "" // Dùng Service Role Key để có quyền upload file
);

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const title = formData.get("title") as string;
        const artist = formData.get("artist") as string;
        const audioFile = formData.get("audioUrl") as File;
        const coverImageUrl = formData.get("coverImageUrl") as string;

        if (!title || !artist || !audioFile) {
            return NextResponse.json({ error: "Thiếu thông tin" }, { status: 400 });
        }

        // 1. Chuyển File thành ArrayBuffer
        const buffer = await audioFile.arrayBuffer();

        // 2. Tạo tên file an toàn (Không dấu cách, không ký tự lạ)
        const cleanFileName = title
            .normalize("NFD")               // Tách dấu tiếng Việt
            .replace(/[\u0300-\u036f]/g, "") // Xóa dấu tiếng Việt
            .replace(/[^a-zA-Z0-9.]/g, "_")  // Thay ký tự đặc biệt & khoảng trắng bằng dấu _
            .toLowerCase();

        const safeFileName = `${Date.now()}-${cleanFileName}`;

        // 3. Upload file thẳng vào Bucket `dpr-ian-assets`
        const { error: uploadError } = await supabase.storage
            .from('dpr-ian-assets')
            .upload(safeFileName, buffer, {
                contentType: audioFile.type,
                upsert: true
            });

        if (uploadError) {
            console.error("Supabase Storage Error:", uploadError.message);
            return NextResponse.json({ error: `Lỗi Supabase Storage: ${uploadError.message}` }, { status: 500 });
        }

        // 4. Lấy link URL công khai từ Supabase
        const { data: { publicUrl } } = supabase.storage
            .from('dpr-ian-assets')
            .getPublicUrl(safeFileName);

        // 5. Thêm vào database bằng Prisma
        const newSong = await prisma.song.create({
            data: {
                title,
                artist,
                searchName: title.toLowerCase(),
                coverImageUrl: coverImageUrl || "",
                audioUrl: publicUrl,
            },
        });

        return NextResponse.json(newSong, { status: 201 });
    } catch (error) {
        console.error("UPLOAD ERROR:", error);
        return NextResponse.json({ error: "Không thể tạo bài hát" }, { status: 500 });
    }
}