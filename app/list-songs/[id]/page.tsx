'use client';

import useAppStore from "@/zuntand/app/slice";
import {
    CloseCircleOutlined,
    PauseCircleFilled,
    PlayCircleFilled,
} from "@ant-design/icons";
import { motion } from "framer-motion";
import { Button } from "antd";
import Image from "next/image";
import { use } from "react";
import { useRouter } from "next/navigation";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function SelectedAlbum({ params }: PageProps) {
    const { id } = use(params);

    const router = useRouter();

    const songs = useAppStore((state) => state.songs);

    const playing = useAppStore((state) => state.playing);

    const setPlaying = useAppStore(
        (state) => state.setPlaying
    );

    const setSelectedSong = useAppStore(
        (state) => state.setSelectedSong
    );

    const selectedSong = songs.find(
        (song) => song.id === id
    );

    if (!selectedSong) {
        return (
            <div className="p-10 text-center">
                Cannot find the selected album.
            </div>
        );
    }

    const handlePlay = () => {
        setSelectedSong(selectedSong);

        setPlaying(!playing);
    };

    return (
        <div
            className="
                min-h-screen
                overflow-hidden

                px-6
                py-10

                bg-linear-to-br
                from-red-50
                via-pink-100
                to-white

                dark:from-[#0f172a]
                dark:via-[#111827]
                dark:to-[#1e293b]

                transition-colors
                duration-300
            "
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
                <div>
                    <p
                        className="
                            mb-2
                            text-xs
                            font-semibold
                            uppercase
                            tracking-[0.3em]

                            text-red-500
                            dark:text-red-400
                        "
                    >
                        Album Details
                    </p>

                    <h1
                        className="
                            text-4xl
                            font-black

                            text-gray-900
                            dark:text-white
                        "
                    >
                        Selected Album
                    </h1>
                </div>

                <Button
                    type="text"
                    onClick={() =>
                        router.push("/list-songs")
                    }
                    icon={
                        <CloseCircleOutlined
                            style={{
                                fontSize: "24px",
                            }}
                        />
                    }
                    className="
                        text-gray-600

                        hover:text-red-500
                        hover:bg-red-500/10

                        dark:text-gray-300
                    "
                />
            </div>

            {/* Album Section */}
            <div
                className="
                    mt-20

                    flex
                    items-center
                    justify-center
                "
            >
                <div
                    className="
                        relative
                        h-85
                        w-85
                    "
                >
                    {/* Vinyl */}
                    <motion.div
                        initial={{
                            x: 0,
                            scale: 0.95,
                        }}
                        animate={{
                            x: playing ? 120 : 0,
                            scale: playing ? 1 : 0.95,
                            rotate: playing ? 360 : 0,
                        }}
                        transition={{
                            x: {
                                duration: 0.7,
                            },
                            scale: {
                                duration: 0.5,
                            },
                            rotate: {
                                repeat: Infinity,
                                duration: 4,
                                ease: "linear",
                            },
                        }}
                        className="
                            absolute
                            left-1/2
                            top-1/2
                            z-0

                            h-70
                            w-70

                            -translate-x-1/2
                            -translate-y-1/2

                            rounded-full

                            will-change-transform
                            transform-gpu
                        "
                        style={{
                            backfaceVisibility:
                                "hidden",
                            WebkitBackfaceVisibility:
                                "hidden",
                        }}
                    >
                        <div
                            className="
                                relative
                                h-full
                                w-full
                                rounded-full

                                bg-black

                                shadow-[0_20px_60px_rgba(0,0,0,0.45)]
                            "
                        >
                            {/* Rings */}
                            <div className="absolute inset-4 rounded-full border border-gray-700" />
                            <div className="absolute inset-8 rounded-full border border-gray-800" />
                            <div className="absolute inset-12 rounded-full border border-gray-700" />
                            <div className="absolute inset-16 rounded-full border border-gray-800" />

                            {/* Center */}
                            <div
                                className="
                                    absolute
                                    left-1/2
                                    top-1/2

                                    h-20
                                    w-20

                                    -translate-x-1/2
                                    -translate-y-1/2

                                    rounded-full
                                    border-8
                                    border-black

                                    bg-red-500
                                "
                            />

                            {/* Hole */}
                            <div
                                className="
                                    absolute
                                    left-1/2
                                    top-1/2
                                    z-10

                                    h-3
                                    w-3

                                    -translate-x-1/2
                                    -translate-y-1/2

                                    rounded-full
                                    bg-white
                                "
                            />
                        </div>
                    </motion.div>

                    {/* Album Cover */}
                    <motion.div
                        animate={{
                            x: playing ? -60 : 0,
                            scale: playing ? 0.96 : 1,
                        }}
                        transition={{
                            duration: 0.7,
                            ease: "easeInOut",
                        }}
                        className="
                            absolute
                            inset-0
                            z-10

                            will-change-transform
                            transform-gpu
                        "
                        style={{
                            backfaceVisibility:
                                "hidden",
                            WebkitBackfaceVisibility:
                                "hidden",
                        }}
                    >
                        <div
                            className="
                                relative
                                h-full
                                w-full
                                overflow-hidden

                                rounded-3xl

                                shadow-[0_20px_80px_rgba(0,0,0,0.35)]
                            "
                        >
                            <Image
                                fill
                                priority
                                src={
                                    selectedSong.coverImageUrl
                                }
                                alt={selectedSong.title}
                                sizes="100vw"
                                className="object-cover"
                            />

                            {/* Overlay */}
                            <div
                                className="
                                    absolute
                                    inset-0
                                    bg-black/25
                                "
                            />

                            {/* Play Button */}
                            <button
                                onClick={handlePlay}
                                className="
                                    absolute
                                    inset-0

                                    flex
                                    items-center
                                    justify-center

                                    group
                                "
                            >
                                <div
                                    className="
                                        flex
                                        h-24
                                        w-24
                                        items-center
                                        justify-center

                                        rounded-full

                                        border
                                        border-white/20

                                        bg-black/30
                                        dark:bg-white/10

                                        shadow-xl

                                        transition-all
                                        duration-300

                                        group-hover:scale-110
                                        group-hover:bg-red-500/80
                                    "
                                >
                                    {playing ? (
                                        <PauseCircleFilled
                                            className="
                                                text-5xl
                                                text-white
                                            "
                                        />
                                    ) : (
                                        <PlayCircleFilled
                                            className="
                                                ml-1
                                                text-5xl
                                                text-white
                                            "
                                        />
                                    )}
                                </div>
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Song Info */}
            <motion.div
                animate={{
                    opacity: 1,
                    y: playing ? 0 : 8,
                }}
                transition={{
                    duration: 0.4,
                }}
                className="
                    mt-16
                    text-center
                "
            >
                <h2
                    className="
                        mb-3
                        text-4xl
                        font-black

                        text-gray-900
                        dark:text-white
                    "
                >
                    {selectedSong.title}
                </h2>

                <p
                    className="
                        text-lg

                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    {selectedSong.artist}
                </p>
            </motion.div>
        </div>
    );
}