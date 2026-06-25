import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EMT 마스터 — 응급구조사 국가시험 플래시카드",
  description: "응급구조사 1급·2급 국가시험 대비 플래시카드 학습 앱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col bg-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
