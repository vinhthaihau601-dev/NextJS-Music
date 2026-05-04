'use client';

import {
	ContainerOutlined,
	DesktopOutlined,
	PieChartOutlined
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from "antd";
import Sider from 'antd/es/layout/Sider';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type MenuItem = Required<MenuProps>['items'][number];

export default function SideBarMenu() {
	const router = useRouter();
	const [collapsed, setCollapsed] = useState(false);

	const items: MenuItem[] = [
		{ key: 'home', icon: <PieChartOutlined />, label: 'Home', onClick: () => router.push('/') },
		{ key: 'list-songs', icon: <DesktopOutlined />, label: 'List songs', onClick: () => router.push('/list-songs') },
		{ key: 'upload', icon: <ContainerOutlined />, label: 'Upload', onClick: () => router.push('/upload-music') },
	];

	return (
		<Sider collapsible collapsedWidth="0" collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
			<Menu
				defaultSelectedKeys={['home']}
				mode="inline"
				theme="dark"
				items={items}
				style={{ height: '100%', borderInlineEnd: 0, padding: "10px", paddingBlock: "3rem" }}
			/>
		</Sider>

	);
};