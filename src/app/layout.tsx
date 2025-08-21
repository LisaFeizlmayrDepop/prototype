import type {Metadata} from 'next';
import { Inter, Roboto } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { SimulationProvider } from '@/contexts/simulation-context';

// Configure the fonts
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const roboto = Roboto({ 
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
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
    <html lang="en" className={`${inter.variable} ${roboto.variable}`}>
      <body className="font-inter antialiased">
        <SimulationProvider>
          {children}
          <Toaster />
        </SimulationProvider>
      </body>
    </html>
  );
}