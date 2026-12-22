import type { Metadata, Viewport } from 'next';
import { Noto_Serif_JP } from 'next/font/google';
import './globals.css';

const notoSerif = Noto_Serif_JP({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: '信条構成診断｜10問でタイプ判定',
  description: '10問の質問に答えて、あなたの信条構成を診断します。カトリック系、正教会系、プロテスタント伝統派、プロテスタント自由派、ペンテコステ・聖霊派の5系統からあなたのタイプを判定。所要時間約1〜2分、回答データは端末内のみ保存。',
  keywords: '信条構成診断, キリスト教, 診断, タイプ判定, 自己理解',
  openGraph: {
    title: '信条構成診断｜10問でタイプ判定',
    description: '10問の質問に答えて、あなたの信条構成を診断します。所要時間約1〜2分。',
    type: 'website',
    locale: 'ja_JP',
  },
  twitter: {
    card: 'summary_large_image',
    title: '信条構成診断｜10問でタイプ判定',
    description: '10問の質問に答えて、あなたの信条構成を診断します。',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={notoSerif.variable}>{children}</body>
    </html>
  );
}

