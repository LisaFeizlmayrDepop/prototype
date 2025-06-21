import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import Link from 'next/link';
import { Cog } from 'lucide-react';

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
        <Link href="/admin" className="fixed bottom-4 right-4 bg-foreground text-background p-3 rounded-full shadow-lg z-50">
            <Cog className="w-6 h-6" />
        </Link>
      </body>
    </html>
  );
}
