import { SearchInput } from "@/components/AppHeader/SearchInput";
import StoreInitializer from "@/components/StoreInitializer";
import { prisma } from "../lib/prisma";
import SongLists from "./SongList";

export default async function SongsPage({
    searchParams,
}: {
    searchParams: Promise<{ search?: string }>;
}) {
    const filters = await searchParams;
    const searchValue = filters.search || "";

    // Nếu Prisma lỗi ở đây, Next.js sẽ tự động bắt được và chuyển sang file error.tsx
    const songs = await prisma.song.findMany({
        where: {
            OR: [
                { title: { contains: searchValue, mode: "insensitive" } },
                { artist: { contains: searchValue, mode: "insensitive" } },
            ],
        },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="p-5 mb-4">
            <StoreInitializer songs={songs} />
            <div className="w-full flex justify-end mb-4">
                <SearchInput />
            </div>
            <SongLists />
        </div>
    );
}