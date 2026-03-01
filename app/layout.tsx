import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '168 断食管理',
  description: '追踪断食、饮食、卡路里、血压和服药',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#22c55e',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} bg-dark-bg text-white`}>
        {children}
      </body>
    </html>
  );
}
