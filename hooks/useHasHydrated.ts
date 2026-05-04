'use client';

import { useEffect, useState } from "react";

export const useHasHydrated = () => {
    const [hasHydrated, setHasHydrated] = useState(false);
    useEffect(() => {
        // biome-ignore lint/correctness / useExhaustiveDependencies: <Đồng bộ hoá dữ liệu từ server với client>
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setHasHydrated(true);
    }, []);
    return hasHydrated;
};