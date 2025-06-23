'use client';

import { useSimulation } from '@/contexts/simulation-context';
import { Button } from '@/components/ui/button';
import { Cog, DollarSign } from 'lucide-react';
import Link from 'next/link';
import { useToast } from "@/hooks/use-toast";

export default function FloatingActionButtons() {
    const { saleCount, setSaleCount } = useSimulation();
    const { toast } = useToast();

    const handleSaleClick = () => {
        setSaleCount(saleCount + 1);
        toast({
            title: "Cha-ching!",
            description: "You've made a sale.",
        });
    };

    return (
        <div className="absolute bottom-24 right-4 z-20 flex items-center gap-3">
            <Button
                variant="secondary"
                size="icon"
                className="rounded-full h-12 w-12 shadow-lg border bg-green-500 hover:bg-green-600 text-white"
                onClick={handleSaleClick}
                aria-label="Trigger new sale"
            >
                <DollarSign className="h-6 w-6" />
            </Button>
            <Link href="/simulation" aria-label="Open simulation command center">
                <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg border animate-spin-slow">
                    <Cog className="h-6 w-6" />
                </Button>
            </Link>
        </div>
    );
}
