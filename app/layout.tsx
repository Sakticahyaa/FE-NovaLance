import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import Header from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NovaLance - Decentralized Freelance Marketplace on Base',
  description: 'The Trust Layer for the Gig Economy. Escrow payments, verified skills, AI matching.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <footer className="border-t border-white/10 py-8">
              <div className="section-container">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <p className="text-gray-text text-sm">
                    © 2026 NovaLance. Built on Base for the Indonesian hackathon.
                  </p>
                  <div className="flex gap-6 text-sm text-gray-text">
                    <a href="#" className="hover:text-primary transition-colors">Docs</a>
                    <a href="#" className="hover:text-primary transition-colors">GitHub</a>
                    <a href="#" className="hover:text-primary transition-colors">Farcaster</a>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
