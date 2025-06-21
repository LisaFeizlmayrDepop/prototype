
"use client";

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft, Shirt, Cog } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useSimulation } from '@/contexts/simulation-context';
import React from 'react';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

interface ShippingItem {
  id: number;
  shipBy: string;
  item: {
    image?: string;
    imageHint?: string;
    name: string;
    details: string;
  };
}

const shippingData: ShippingItem[] = [
    {
        id: 1,
        shipBy: 'Ship in 3 days',
        item: { name: 'Branded T-shirt', details: '$10 • L' },
    },
    {
        id: 2,
        shipBy: 'Ship in 1 day',
        item: { name: 'Nike Sneakers', details: '$85 • 9.5' },
    },
    {
        id: 3,
        shipBy: 'Ship in 2 days',
        item: { name: 'Vintage Denim Jacket', details: '$45 • M' },
    },
    {
        id: 4,
        shipBy: 'Ship in 4 days',
        item: { name: 'Summer Dress', details: '$30 • S' },
    },
     {
        id: 5,
        shipBy: 'Ship in 1 day',
        item: { name: 'Leather Boots', details: '$120 • 8' },
    },
];

const ItemPlaceholder = () => (
    <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
        <Shirt className="w-8 h-8 text-muted-foreground" />
    </div>
)

const ShippingItemCard = ({ item }: { item: ShippingItem }) => (
  <Card className="overflow-hidden shadow-none border-0 rounded-none border-b">
    <CardContent className="p-4 flex items-center gap-4">
        <ItemPlaceholder />
        <div className="flex-grow space-y-3">
            <p className="text-destructive text-xs font-bold">{item.shipBy}</p>
            <div>
                <p className="font-bold text-sm">{item.item.name}</p>
                <p className="text-xs text-muted-foreground">{item.item.details}</p>
            </div>
             <Dialog>
                <DialogTrigger asChild>
                    <Button size="sm" className="h-9 bg-foreground text-background hover:bg-foreground/90 font-bold px-4">View Shipping label</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Shipping Label</DialogTitle>
                        <DialogDescription>
                            Scan this QR code at your shipping provider to print your label.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center p-4">
                        <Image
                            src="https://placehold.co/256x256.png"
                            width={256}
                            height={256}
                            alt="Shipping QR Code"
                            data-ai-hint="qr code"
                        />
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    </CardContent>
  </Card>
);


function ShippingPageContent({ onBack }: { onBack: () => void }) {
    const { saleCount } = useSimulation();
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const showShippingItems = isMounted && saleCount > 0;

    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Orders to ship {showShippingItems && `(${saleCount})`}</h1>
            </header>
            
            <main>
              {showShippingItems ? (
                shippingData.slice(0, saleCount).map(item => (
                  <ShippingItemCard item={item} key={item.id} />
                ))
              ) : (
                <div className="text-center p-8 text-muted-foreground">
                    <p>No orders to ship right now.</p>
                </div>
              )}
            </main>
        </div>
    );
}


export default function ShippingRoute() {
    const router = useRouter();

    const handleTabChange = (tabId: Tab) => {
        router.push(`/?tab=${tabId}`);
    };

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-20 scrollbar-hide">
                    <ShippingPageContent onBack={() => router.push('/?tab=profile')} />
                </div>
                <BottomNav activeTab="profile" setActiveTab={handleTabChange} />
                <Link href="/simulation" className="absolute bottom-24 right-4 z-20">
                    <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg border animate-spin-slow">
                        <Cog className="h-6 w-6" />
                    </Button>
                </Link>
            </div>
        </div>
    );
}
