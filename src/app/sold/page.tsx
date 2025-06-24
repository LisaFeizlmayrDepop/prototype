
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useSimulation } from '@/contexts/simulation-context';
import FloatingActionButtons from '@/components/floating-action-buttons';
import Image from 'next/image';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile' | 'testing';

interface SoldItem {
  id: number;
  name: string;
  dateSold: string;
  price: string;
  image: string;
  imageHint: string;
}

const soldData: SoldItem[] = [
    { id: 1, name: 'Branded T-shirt', dateSold: '20 Jun 2024', price: '$10.00', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop', imageHint: 'patterned t-shirt' },
    { id: 2, name: 'Vintage Jeans', dateSold: '19 Jun 2024', price: '$25.00', image: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=500&h=500&fit=crop', imageHint: 'denim jeans' },
    { id: 3, name: 'Nike Sneakers', dateSold: '17 Jun 2024', price: '$85.00', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop', imageHint: 'red sneaker' },
    { id: 4, name: 'Graphic Hoodie', dateSold: '15 Jun 2024', price: '$40.00', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=500&fit=crop', imageHint: 'black hoodie' },
    { id: 5, name: 'Leather Jacket', dateSold: '12 Jun 2024', price: '$150.00', image: 'https://images.unsplash.com/photo-1520012802991-758b68c2d28b?w=500&h=500&fit=crop', imageHint: 'leather jacket' },
];

const staticSoldData: SoldItem[] = [
    { id: 6, name: 'Summer Dress', dateSold: '10 May 2024', price: '$35.00', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=500&fit=crop', imageHint: 'summer dress' },
    { id: 7, name: 'Fedora Hat', dateSold: '08 May 2024', price: '$18.00', image: 'https://images.unsplash.com/photo-1533055640235-3f38933453b6?w=500&h=500&fit=crop', imageHint: 'fedora hat' },
    { id: 8, name: 'Denim Shorts', dateSold: '05 May 2024', price: '$22.00', image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=500&h=500&fit=crop', imageHint: 'denim shorts' },
    { id: 9, name: 'Flowy Blouse', dateSold: '02 May 2024', price: '$30.00', image: 'https://images.unsplash.com/photo-1594904351111-a072f877249a?w=500&h=500&fit=crop', imageHint: 'flowy blouse' },
    { id: 10, name: 'Ankle Boots', dateSold: '01 May 2024', price: '$60.00', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop', imageHint: 'ankle boots' },
];


const SoldItemRow = ({ item }: { item: SoldItem }) => (
    <div className="flex items-center gap-4 py-4">
        <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden">
            <Image src={item.image} alt={item.name} data-ai-hint={item.imageHint} width={64} height={64} className="object-cover w-full h-full" />
        </div>
        <div className="flex-grow">
            <p className="font-bold text-sm">{item.name}</p>
            <p className="text-xs text-muted-foreground">Sold on {item.dateSold}</p>
        </div>
        <p className="font-bold text-sm">{item.price}</p>
    </div>
);


function SoldPageContent({ onBack }: { onBack: () => void }) {
    const { saleCount } = useSimulation();
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const simulatedItems = isMounted ? soldData.slice(0, saleCount) : [];
    const itemsToDisplay = [...simulatedItems, ...staticSoldData];

    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Sold</h1>
            </header>
            
            <main className="px-4">
                <div className="py-4">
                    <h2 className="text-lg font-bold">This month</h2>
                    <p className="text-sm text-muted-foreground">
                      {isMounted && saleCount > 0 ? `You sold ${saleCount} item${saleCount > 1 ? 's' : ''}` : 'You have not sold any items this month.'}
                    </p>
                </div>
                 <div>
                    {itemsToDisplay.map((item, index) => (
                        <React.Fragment key={item.id}>
                          {index > 0 && <Separator />}
                          <SoldItemRow item={item} />
                        </React.Fragment>
                    ))}
                </div>
            </main>
        </div>
    );
}


export default function SoldRoute() {
    const router = useRouter();

    const handleTabChange = (tabId: Tab) => {
        router.push(`/?tab=${tabId}`);
    };

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-20 scrollbar-hide">
                    <SoldPageContent onBack={() => router.push('/?tab=profile')} />
                </div>
                <BottomNav activeTab="profile" setActiveTab={handleTabChange} />
                <FloatingActionButtons />
            </div>
        </div>
    );
}

    
