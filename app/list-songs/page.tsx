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

    const songs = await prisma.song.findMany({
        where: {
            OR: [
                {
                    title: {
                        contains: searchValue,
                        mode: "insensitive",
                    },
                },
                {
                    artist: {
                        contains: searchValue,
                        mode: "insensitive",
                    },
                },
            ],
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return (
        <div
            className="
                min-h-screen
                p-6

                bg-linear-to-br
                from-red-50
                via-pink-100
                to-white

                dark:from-[#0f172a]
                dark:via-[#111827]
                dark:to-[#1e293b]
            "
        >
            <StoreInitializer songs={songs} />

            {/* Header */}
            <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <p
                        className="
                            uppercase
                            tracking-[0.25em]
                            text-xs
                            font-semibold
                            mb-2

                            text-red-500
                            dark:text-red-400
                        "
                    >
                        Music Library
                    </p>

                    <h1
                        className="
                            text-4xl
                            font-black

                            text-gray-900
                            dark:text-white
                        "
                    >
                        Song Collection
                    </h1>

                    <p
                        className="
                            mt-2
                            text-sm

                            text-gray-500
                            dark:text-gray-400
                        "
                    >
                        Browse and manage your uploaded tracks.
                    </p>
                </div>

                <div className="w-full md:w-[320px] flex items-center justify-end">
                    <SearchInput />
                </div>
            </div>

            <SongLists />
        </div>
    );
}