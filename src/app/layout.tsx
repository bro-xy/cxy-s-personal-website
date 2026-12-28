import type { Metadata, Viewport } from "next";

import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  icons: { icon: "/trail/peak.svg" },
  title: {
    default: "陈熙雅 · 向野而生",
    template: "%s · 陈熙雅",
  },
  description:
    "陈熙雅的个人网站。从软件工程、项目管理和测试，到独立开发、内容运营、兼职活动和 1688 店铺。",
  keywords: [
    "陈熙雅",
    "项目管理",
    "软件测试",
    "内容运营",
    "软件工程",
    "应届生",
    "作品集",
  ],
  authors: [{ name: "陈熙雅" }],
  openGraph: {
    title: "陈熙雅 · 向野而生",
    description:
      "我在上海读软件工程。平时做项目、写小程序，周末常在活动现场。空下来，喜欢往山里走。",
    type: "website",
    locale: "zh_CN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#103355",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body id="page-top" className="isolate flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
