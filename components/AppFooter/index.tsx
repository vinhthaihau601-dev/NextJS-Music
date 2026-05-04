'use client'

import useAppStore from "@/zuntand/app/slice";
import { Footer } from "antd/es/layout/layout";
import { CloseCircleOutlined } from "@ant-design/icons";
import { Button } from "antd";

export const AppFooter = () => {
    const playing = useAppStore(state => state.playing);
    const setPlaying = useAppStore(state => state.setPlaying)
    const selectedAlbum = useAppStore(state => state.selectedSong);

    return (
        <Footer style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", paddingInline: "1rem" }}>
            {selectedAlbum && playing && (
                <div className="fixed bottom-0 left-0 w-full p-4 bg-gray-100 dark:bg-gray-900 border-t shadow-2xl">
                    <div className="max-w-4xl mx-auto flex items-center gap-4">
                        <span className="text-sm font-bold hidden md:block">NOW PLAYING: {selectedAlbum.title}</span>
                        <audio controls autoPlay className="w-full">
                            <source src={selectedAlbum.audioUrl} type="audio/mpeg" />
                            <track kind="captions" />
                        </audio>
                        <Button
                            icon={<CloseCircleOutlined style={{ fontSize: '24px' }} />}
                            type="text"
                            size="small"
                            onClick={() => setPlaying(!playing)}
                        />
                    </div>
                </div>
            )}
        </Footer>
    );
}