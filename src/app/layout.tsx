import type { Metadata, Viewport } from "next";

import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const description = "我是陈熙雅，周中是软件测试实习生，周末做活动督导、教 SPIKE 编程，也做家教。最近在学 AI，正在做兼职报名系统「煎职」。";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://nshmpp.cn"),
  icons: { icon: "/trail/peak.svg" },
  title: {
    default: "陈熙雅 · 向野而生",
    template: "%s · 陈熙雅",
  },
  description,
  keywords: [
    "陈熙雅",
    "项目管理",
    "软件测试",
    "内容运营",
    "软件工程",
    "上海活动督导",
    "AI 辅助开发",
    "应届生",
    "作品集",
  ],
  authors: [{ name: "陈熙雅" }],
  openGraph: {
    title: "陈熙雅 · 向野而生",
    description,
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
