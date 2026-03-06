import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "博色AI2025",
  description: "Bose AI Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-[#0B0B1F]">{children}</body>
    </html>
  );
}
