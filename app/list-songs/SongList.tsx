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
    const songs = useAppStore(state => state.songs);
    if (!songs.length) return (
        <div>
            No songs have been found!!!
            <Button onClick={() => router.push('/upload-music')}>
                Upload song
            </Button>
        </div>
    )

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {
                songs.map((song: playList) => (
                    <Link href={`/list-songs/${song.id}`} key={song.id}>
                        <motion.div
                            layoutId={`album-${song.id}`}
                            className="mb-2 block p-4 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:scale-105 transition-transform cursor-pointer"
                        >
                            {/* 1. Tạo một container có tỉ lệ cố định (ví dụ vuông) */}
                            <div className="relative aspect-square w-full overflow-hidden rounded">
                                <Image
                                    src={song.coverImageUrl}
                                    alt={song.title}
                                    fill // Ảnh sẽ tự to bằng div cha
                                    className="object-cover" // Giúp ảnh không bị méo (giống background-size: cover)
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Tối ưu hiệu năng load ảnh
                                />
                            </div>

                            <div className="mt-2 w-full text-center">
                                <h2 className="font-bold dark:text-white">{song.title.toUpperCase()}</h2>
                            </div>
                        </motion.div>

                    </Link>
                ))
            }
        </div>
    );
}