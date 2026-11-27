import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Coy — Discover',
  description: 'A swipe-based discovery experience for Coy with mutual matching and zero-leak privacy.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#faf8f5',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#121110] text-stone-900 min-h-screen antialiased flex flex-col items-center justify-center p-0 md:p-6 lg:p-8">
        {children}
      </body>
    </html>
  );
}
