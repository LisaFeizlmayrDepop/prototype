
"use client";

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft } from 'lucide-react';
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
import FloatingActionButtons from '@/components/floating-action-buttons';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile' | 'testing';

interface ShippingItem {
  id: number;
  shipBy: string;
  item: {
    image: string;
    imageHint: string;
    name: string;
    details: string;
  };
}

const shippingData: ShippingItem[] = [
    {
        id: 1,
        shipBy: 'Ship in 3 days',
        item: { name: 'Branded T-shirt', details: '$10 • L', image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg', imageHint: 'patterned t-shirt' },
    },
    {
        id: 2,
        shipBy: 'Ship in 1 day',
        item: { name: 'Nike Sneakers', details: '$85 • 9.5', image: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg', imageHint: 'red sneaker' },
    },
    {
        id: 3,
        shipBy: 'Ship in 2 days',
        item: { name: 'Vintage Denim Jacket', details: '$45 • M', image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', imageHint: 'denim jacket' },
    },
    {
        id: 4,
        shipBy: 'Ship in 4 days',
        item: { name: 'Summer Dress', details: '$30 • S', image: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg', imageHint: 'summer dress' },
    },
     {
        id: 5,
        shipBy: 'Ship in 1 day',
        item: { name: 'Leather Boots', details: '$120 • 8', image: 'https://media-photos.depop.com/b1/24152143/2494050065_05abde56c2994481a811361215d56fdf/P0.jpg', imageHint: 'leather boots' },
    },
];

const ShippingItemCard = ({ item }: { item: ShippingItem }) => (
  <Card className="overflow-hidden shadow-none border-0 rounded-none border-b">
    <CardContent className="p-4 flex items-center gap-4">
        <div className="w-16 h-16 bg-muted rounded-md flex-shrink-0 overflow-hidden">
            <Image src={item.item.image} alt={item.item.name} data-ai-hint={item.item.imageHint} width={64} height={64} className="object-cover w-full h-full" />
        </div>
        <div className="flex-grow space-y-3">
            <p className="text-destructive text-xs font-bold">{item.shipBy}</p>
            <div>
                <p className="font-bold text-base">{item.item.name}</p>
                <p className="text-sm text-muted-foreground">{item.item.details}</p>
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
                    <ShippingPageContent onBack={() => router.back()} />
                </div>
                <BottomNav activeTab="profile" setActiveTab={handleTabChange} />
                <FloatingActionButtons />
            </div>
        </div>
    );
}

    
