import { AppFooter } from "@/components/AppFooter";
import { AppHeader } from "@/components/AppHeader";
import SideBarMenu from "@/components/SideBarMenu";
import ThemeProvider from "@/components/ThemeProvider";
import { App, Layout } from "antd";
import { Content } from "antd/es/layout/layout";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className="h-full m-0 p-0">
        <App>
          <ThemeProvider>
            {/* Layout ngoài cùng: min-h-screen */}
            <Layout style={{ minHeight: '100vh' }}>

              <SideBarMenu />

              {/* Layout nội dung bên phải */}
              <Layout className="bg-transparent flex flex-col px-10">
                <AppHeader />

                {/* flex-auto đảm bảo Content chiếm toàn bộ không gian còn trống */}
                <Content className="flex flex-col flex-auto bg-transparent">
                  {children}
                </Content>

                <AppFooter />
              </Layout>

            </Layout>
          </ThemeProvider>
        </App>
      </body>
    </html>
  );
}
