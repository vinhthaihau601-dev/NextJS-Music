'use client';
import { SearchOutlined } from "@ant-design/icons";
import { Button, Input } from "antd";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";

export const SearchInput = () => {
    const [expanded, setExpanded] = useState(false);
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const handleSearch = useDebouncedCallback((searchTerm: string) => {
        const params = new URLSearchParams(searchParams);
        if (searchTerm) {
            params.set("search", searchTerm); // Dùng 'query' hoặc 'search' tùy bạn
        } else {
            params.delete("search");
        }

        // replace() của next/navigation hoạt động mượt mà với App Router
        replace(`${pathname}?${params.toString()}`);
    }, 400);
    return (
        <div className="flex gap-1 items-center">
            <div
                className={`transition-all duration-300 ease-in-out overflow-hidden flex items-center ${expanded ? 'w-64 opacity-100' : 'w-0 opacity-0'
                    }`}
            >
                <Input
                    placeholder="Search your song..."
                    className="mr-2"
                    autoFocus={expanded}
                    onPressEnter={(e) => handleSearch(e.currentTarget.value)}
                />
            </div>

            <Button
                type="text"
                icon={<SearchOutlined />}
                onClick={() => setExpanded(!expanded)}
                className="dark:text-white"
                shape="circle"
            />
        </div>
    );
};