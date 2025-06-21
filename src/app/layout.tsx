import type {Metadata} from 'next';
import { Work_Sans } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { SimulationProvider } from '@/contexts/simulation-context';
import SaleConfetti from '@/components/sale-confetti';

const workSans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Depop app mockup',
  description: 'A mockup of the Depop application created with Next.js and Tailwind CSS.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${workSans.variable}`}>
      <body className="font-body antialiased">
        <SimulationProvider>
          {children}
          <Toaster />
          <SaleConfetti />
        </SimulationProvider>
      </body>
    </html>
  );
}
