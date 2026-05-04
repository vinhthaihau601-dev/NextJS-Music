'use client';
import { Skeleton } from "antd";

export default function SongListSkeleton() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[...Array(6)].map((_, index) => (
                <div
                    key={index}
                    className="mb-2 block p-4 rounded-lg bg-white dark:bg-gray-800 shadow-md"
                >
                    {/* Skeleton Image của Antd */}
                    <div className="flex justify-center mb-4">
                        <Skeleton.Image active style={{ width: 250, height: 250 }} />
                    </div>
                    <div className="flex justify-center">
                        <Skeleton.Input active size="small" block />
                    </div>
                </div>
            ))}
        </div>
    );
}
