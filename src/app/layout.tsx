import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { SimulationProvider } from '@/contexts/simulation-context';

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
    <html lang="en">
      <body className="font-body antialiased">
        <SimulationProvider>
          {children}
          <Toaster />
        </SimulationProvider>
      </body>
    </html>
  );
}
