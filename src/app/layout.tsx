import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "혼밥맵 | 혼자 먹기 편한 곳",
  description: "지도 기반으로 혼밥 친화 식당을 찾고, 유저 제보로 최신 정보를 공유합니다.",
  openGraph: {
    title: "혼밥맵 | 혼자 먹기 편한 곳",
    description: "지도 기반으로 혼밥 친화 식당을 찾고, 유저 제보로 최신 정보를 공유합니다.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <meta name="theme-color" content="#FF8C42" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
