'use client';

import useAppStore from "@/zuntand/app/slice";
import { CloseCircleOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { use } from "react";

// Đổi từ 'next/router' sang 'next/navigation' cho App Router
import { useRouter } from "next/navigation";
import Image from "next/image";

// 1. Định nghĩa Interface cho Params (Dạng Promise)
interface PageProps {
    params: Promise<{ id: string }>;
}

export default function SelectedAlbum({ params }: PageProps) {
    // 2. Sử dụng 'use' để mở gói params với kiểu dữ liệu đã định nghĩa
    const { id } = use(params);
    const setPlaying = useAppStore(state => state.setPlaying);
    const setSelectedSong = useAppStore(state => state.setSelectedSong);
    const playing = useAppStore(state => state.playing);
    const songs = useAppStore(state => state.songs);
    const router = useRouter();
    const selectedAlbum = songs.find((song) => song.id === id);

    if (!selectedAlbum) return <div className="p-10 text-center">Cannot find the selected album.</div>;

    return (
        <div className="font-serif w-full min-h-full p-5">
            <div className="flex justify-between items-center mb-4">
                <h1 className="font-bold text-2xl">SELECTED ALBUM:</h1>
                <Button
                    icon={<CloseCircleOutlined style={{ fontSize: '24px' }} />}
                    type="text" // Antd hiện đại dùng type="text" thay cho variant/ghost nếu chỉ muốn icon
                    onClick={() => router.back()}
                />
            </div>

            {selectedAlbum?.coverImageUrl && (
                <div className=" mb-2 block p-4 rounded-lg shadow-md bg-white dark:bg-gray-800 max-w-xl mx-auto text-center">
                    <button
                        onClick={() => {
                            setSelectedSong(selectedAlbum);
                            setPlaying(!playing);
                        }}
                        className="cursor-pointer border-none bg-transparent p-0 w-full"
                    >
                        <div className="relative w-full h-full aspect-square">
                            <Image
                                fill
                                src={selectedAlbum.coverImageUrl}
                                alt={selectedAlbum.title}
                                className="w-full h-auto rounded-lg shadow-lg hover:opacity-90 transition-opacity"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Tối ưu hiệu năng load ảnh
                            />
                        </div>
                    </button>
                    <div className="mt-4 text-lg text-gray-600 font-bold dark:text-white">
                        <h2>
                            {selectedAlbum.title?.toUpperCase()} - {selectedAlbum.artist?.toUpperCase()}
                        </h2>
                    </div>
                </div>
            )}

            {/* {playing && (
                <div className="fixed bottom-0 left-0 w-full p-4 bg-gray-100 dark:bg-gray-900 border-t shadow-2xl">
                    <div className="max-w-4xl mx-auto flex items-center gap-4">
                        <span className="text-sm font-bold hidden md:block">NOW PLAYING</span>
                        <audio controls autoPlay className="w-full">
                            <source src={selectedAlbum.audioUrl} type="audio/mpeg" />
                            <track kind="captions" />
                        </audio>
                    </div>
                </div>
            )} */}
        </div>
    );
}
