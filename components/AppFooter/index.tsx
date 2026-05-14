'use client';

import useAppStore from "@/zuntand/app/slice";
import { Footer } from "antd/es/layout/layout";
import {
    CloseCircleOutlined,
    PlayCircleFilled,
} from "@ant-design/icons";
import { Button } from "antd";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export const AppFooter = () => {
    const router = useRouter();

    const playing = useAppStore((state) => state.playing);

    const setPlaying = useAppStore((state) => state.setPlaying);

    const selectedSong = useAppStore((state) => state.selectedSong);

    const songs = useAppStore((state) => state.songs);

    const setSelectedSong = useAppStore(
        (state) => state.setSelectedSong
    );

    const indexOfSong = songs.findIndex(
        (song) => song.id === selectedSong?.id
    );

    const nextSelectedSong =
        indexOfSong + 1 === songs.length
            ? songs[0]
            : songs[indexOfSong + 1];

    return (
        <Footer
            style={{
                padding: 0,
                background: "transparent",
            }}
        >
            <AnimatePresence>
                {selectedSong && playing && (
                    <motion.div
                        initial={{
                            y: 100,
                            opacity: 0,
                        }}
                        animate={{
                            y: 0,
                            opacity: 1,
                        }}
                        exit={{
                            y: 100,
                            opacity: 0,
                        }}
                        transition={{
                            duration: 0.3,
                        }}
                        className="
                            fixed
                            bottom-0
                            left-0
                            w-full
                            z-50

                            border-t

                            bg-white/90
                            border-gray-200
                            backdrop-blur-xl

                            dark:bg-[#0f172a]/90
                            dark:border-white/10
                        "
                    >
                        <div
                            className="
                                max-w-7xl
                                mx-auto

                                px-4
                                py-4

                                flex
                                items-center
                                justify-center
                                gap-4
                            "
                        >
                            {/* Album Cover */}
                            <div
                                className="
                                    relative
                                    w-16
                                    h-16
                                    rounded-2xl
                                    overflow-hidden
                                    shrink-0

                                    shadow-lg
                                "
                            >
                                <Image
                                    src={selectedSong.coverImageUrl}
                                    alt={selectedSong.title}
                                    fill
                                    className="object-cover"
                                />

                                <div
                                    className="
                                        absolute
                                        inset-0

                                        bg-black/20

                                        flex
                                        items-center
                                        justify-center
                                    "
                                >
                                    <PlayCircleFilled className="text-white text-2xl" />
                                </div>
                            </div>

                            {/* Song Info */}
                            <div
                                className="
                                    min-w-0
                                    cursor-pointer
                                "
                                onClick={() =>
                                    router.replace(
                                        `/list-songs/${selectedSong.id}`
                                    )
                                }
                            >
                                <p
                                    className="
                                        text-xs
                                        uppercase
                                        tracking-[0.2em]
                                        mb-1

                                        text-red-500
                                        dark:text-red-400
                                    "
                                >
                                    Now Playing
                                </p>

                                <h2
                                    className="
                                        font-bold
                                        truncate

                                        text-gray-900
                                        dark:text-white
                                    "
                                >
                                    {selectedSong.title}
                                </h2>

                                <p
                                    className="
                                        text-sm
                                        truncate

                                        text-gray-500
                                        dark:text-gray-400
                                    "
                                >
                                    {selectedSong.artist}
                                </p>
                            </div>

                            {/* Audio Player */}
                            <div className="flex-1 max-w-xl">
                                <audio
                                    controls
                                    autoPlay
                                    className="w-full rounded-xl"
                                    src={selectedSong.audioUrl}
                                    onEnded={() => {
                                        setSelectedSong(nextSelectedSong);

                                        router.replace(
                                            `/list-songs/${nextSelectedSong.id}`
                                        );
                                    }}
                                >
                                    <track kind="captions" />
                                </audio>
                            </div>

                            {/* Close Button */}
                            <Button
                                icon={
                                    <CloseCircleOutlined
                                        style={{
                                            fontSize: "24px",
                                        }}
                                    />
                                }
                                type="text"
                                size="large"
                                className="
                                    flex
                                    items-center
                                    justify-center

                                    text-gray-500

                                    hover:text-red-500
                                    hover:bg-red-500/10

                                    dark:text-gray-300
                                    dark:hover:text-red-400
                                "
                                onClick={() => setPlaying(false)}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </Footer>
    );
};