import type { Metadata } from 'next';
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
  title: 'Little Lemon Mongolia',
  icons: { icon: '/favicon.svg' },
  description: 'Амттай, шинэхэн, Mediterranean стиль хоол. Гэр бүлийн ресторанд тань тавтай морил.',
};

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
      </body>
    </html>
  );
}
