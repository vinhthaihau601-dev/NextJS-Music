import { Header } from "antd/es/layout/layout";
import ToggleTheme from "./ToggleTheme";

export const AppHeader = () => {
    return (
        <Header style={{ display: "flex", position: "sticky", top: "0", gap: "1rem", alignItems: "center", justifyContent: "flex-end", paddingInline: "1rem", zIndex: "100" }}>
            <ToggleTheme />
        </Header>
    );
};