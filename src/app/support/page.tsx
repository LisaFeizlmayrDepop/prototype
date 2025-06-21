
"use client";

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Cog } from 'lucide-react';

export default function SupportPage() {
    const router = useRouter();
    const supportUrl = "https://depophelp.zendesk.com/hc/en-gb/requests/new?ticket_form_id=6804528236049";

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative animate-fade-in">
                <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b flex-shrink-0">
                    <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={() => router.push('/?tab=profile')}>
                        <ChevronLeft className="w-6 h-6" />
                    </Button>
                    <h1 className="text-lg font-bold">Support</h1>
                </header>
                <div className="flex-1 overflow-hidden">
                    <iframe
                        src={supportUrl}
                        className="w-full h-full border-0"
                        title="Depop Support"
                    ></iframe>
                </div>
                <Link href="/simulation" className="absolute bottom-4 right-4 z-20">
                    <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg border animate-spin-slow">
                        <Cog className="h-6 w-6" />
                    </Button>
                </Link>
            </div>
        </div>
    )
}
