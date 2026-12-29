import type { Metadata, Viewport } from 'next';
import { Karla, Markazi_Text } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const karla = Karla({ 
  subsets: ['latin'], 
  variable: '--font-karla',
  display: 'swap',
});

const markazi = Markazi_Text({ 
  subsets: ['latin'], 
  variable: '--font-markazi',
  display: 'swap',
});

export const metadata: Metadata = {
  manifest: "/manifest.json",
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Little Lemon" },
  title: 'Little Lemon Mongolia',
  description: 'Амттай, шинэхэн, Mediterranean стиль хоол. Гэр бүлийн ресторанд тань тавтай морил.',
};

export const viewport: Viewport = { themeColor: "#495E57" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mn">
      <body className={`${karla.variable} ${markazi.variable} font-sans flex flex-col min-h-screen bg-light`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <Toaster position="top-center" richColors />
        <script src="/pwa.js" defer />
      </body>
    </html>
  );
}
