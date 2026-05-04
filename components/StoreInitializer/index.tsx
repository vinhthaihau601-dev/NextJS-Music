'use client';

import useAppStore from '@/zuntand/app/slice';
import { playList } from '@/zuntand/app/types';
import { useEffect } from 'react';

export default function StoreInitializer({ songs }: { songs: playList[] }) {
    useEffect(() => {
        // biome-ignore lint/correctness / useExhaustiveDependencies: <Đồng bộ hoá dữ liệu từ server với client>
        useAppStore.setState({ songs });
    }, [songs]);

    return null;
}