import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css'

export const metadata: Metadata = {
  title: 'Ayen Medina Camargo - Full Stack Engineer',
  description: 'Portfolio of Ayen Medina Camargo, Full Stack Engineer',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg text-text antialiased">
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
      </body> 
    </html>
  );
}