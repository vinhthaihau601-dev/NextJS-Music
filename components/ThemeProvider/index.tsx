'use client';

import { ConfigProvider, theme as antdTheme } from "antd";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";

// Component con để đồng bộ theme của antd với next-themes
function AntdSyncProvider({ children }: { children: React.ReactNode }) {
    const { resolvedTheme } = useTheme(); // resolvedTheme sẽ biết chính xác là 'dark' hay 'light'

    return (
        <ConfigProvider
            theme={{
                algorithm: resolvedTheme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
            }}
        >
            {children}
        </ConfigProvider>
    );
}

// Component tổng bọc ngoài cùng
export default function ThemeProvider({ children }: { children: React.ReactNode }) {

    return (
        <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
            <AntdSyncProvider>{children}</AntdSyncProvider>
        </NextThemesProvider>
    );
}
