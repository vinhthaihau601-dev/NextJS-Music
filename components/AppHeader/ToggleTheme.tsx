'use client';

import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useTheme } from "next-themes";

export default function ToggleTheme() {
	const { theme, setTheme } = useTheme()

	const handleToggleTheme = () => {
		const root = document.documentElement;
		if (root.classList.contains("dark")) {
			root.classList.remove("dark");
			localStorage.setItem("theme", "light");
			setTheme("light");
		} else {
			root.classList.add("dark");
			localStorage.setItem("theme", "dark");
			setTheme("dark");
		}
	};

	return (
		<Button
			shape="circle"
			icon={theme !== "light" ? <SunOutlined /> : <MoonOutlined />}
			variant="dashed"
			color={theme !== "light" ? "yellow" : "default"}
			ghost
			onClick={handleToggleTheme}
		/>
	);
}
