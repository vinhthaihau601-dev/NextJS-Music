'use client';

import useAppStore from "@/zuntand/app/slice";
import { playList } from "@/zuntand/app/types";

import { Button } from "antd";

import { motion } from "framer-motion";

import Image from "next/image";
import Link from "next/link";

import { useRouter } from "next/navigation";

export default function SongLists() {
    const router = useRouter();

    const songs = useAppStore((state) => state.songs);

    if (!songs.length) {
        return (
            <div
                className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-center
                    py-24
                    rounded-3xl
                    border

                    bg-white
                    border-gray-200
                    shadow-lg

                    dark:bg-white/5
                    dark:border-white/10
                    dark:backdrop-blur-xl
                "
            >
                <div
                    className="
                        w-20
                        h-20
                        rounded-2xl
                        mb-6

                        bg-red-500/10

                        flex
                        items-center
                        justify-center
                    "
                >
                    <span className="text-4xl">🎵</span>
                </div>

                <h2
                    className="
                        text-2xl
                        font-bold
                        mb-2

                        text-gray-900
                        dark:text-white
                    "
                >
                    No songs found
                </h2>

                <p
                    className="
                        mb-6
                        text-sm

                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    Start building your music library now.
                </p>

                <Button
                    type="primary"
                    size="large"
                    onClick={() => router.push("/upload-music")}
                    className="
                        h-12
                        px-8
                        rounded-2xl
                        border-none
                        font-semibold

                        bg-linear-to-r
                        from-red-500
                        to-pink-500
                    "
                >
                    Upload Song
                </Button>
            </div>
        );
    }

    return (
        <div
            className="
                grid
                grid-cols-1
                md:grid-cols-2
                xl:grid-cols-3
                gap-8
            "
        >
            {songs.map((song: playList) => (
                <Link
                    href={`/list-songs/${song.id}`}
                    key={song.id}
                >
                    <motion.div
                        whileHover={{
                            y: -8,
                        }}
                        transition={{
                            duration: 0.25,
                        }}
                        layoutId={`album-${song.id}`}
                        className="
                            group
                            overflow-hidden
                            rounded-3xl
                            border
                            cursor-pointer

                            bg-white
                            border-gray-200
                            shadow-lg

                            hover:shadow-2xl

                            dark:bg-white/5
                            dark:border-white/10
                            dark:backdrop-blur-xl
                            dark:hover:bg-white/8
                        "
                    >
                        {/* Image */}
                        <div className="relative aspect-square overflow-hidden">
                            <Image
                                src={song.coverImageUrl}
                                alt={song.title}
                                fill
                                className="
                                    object-cover
                                    transition-transform
                                    duration-500

                                    group-hover:scale-110
                                "
                                sizes="
                                    (max-width: 768px) 100vw,
                                    (max-width: 1200px) 50vw,
                                    33vw
                                "
                            />

                            {/* Overlay */}
                            <div
                                className="
                                    absolute
                                    inset-0

                                    bg-linear-to-t
                                    from-black/70
                                    via-black/10
                                    to-transparent

                                    opacity-0
                                    group-hover:opacity-100

                                    transition-all
                                    duration-300
                                "
                            />

                            {/* Play Button */}
                            <div
                                className="
                                    absolute
                                    bottom-4
                                    right-4

                                    w-14
                                    h-14
                                    rounded-full

                                    bg-red-500

                                    flex
                                    items-center
                                    justify-center

                                    text-white
                                    text-xl

                                    opacity-0
                                    translate-y-4

                                    group-hover:opacity-100
                                    group-hover:translate-y-0

                                    transition-all
                                    duration-300

                                    shadow-lg
                                "
                            >
                                ▶
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                            <h2
                                className="
                                    text-lg
                                    font-bold
                                    truncate

                                    text-gray-900
                                    dark:text-white
                                "
                            >
                                {song.title}
                            </h2>

                            <p
                                className="
                                    mt-1
                                    text-sm

                                    text-gray-500
                                    dark:text-gray-400
                                "
                            >
                                {song.artist}
                            </p>

                            <div
                                className="
                                    mt-4
                                    flex
                                    items-center
                                    justify-between
                                "
                            >
                                <span
                                    className="
                                        text-xs
                                        font-medium
                                        px-3
                                        py-1
                                        rounded-full

                                        bg-red-500/10
                                        text-red-500

                                        dark:text-red-300
                                    "
                                >
                                    TRACK
                                </span>

                                <span
                                    className="
                                        text-xs

                                        text-gray-400
                                        dark:text-gray-500
                                    "
                                >
                                    View Details
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </Link>
            ))}
        </div>
    );
}