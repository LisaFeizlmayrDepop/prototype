
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft, Shirt, Cog } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useSimulation } from '@/contexts/simulation-context';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

interface SoldItem {
  id: number;
  name: string;
  dateSold: string;
  price: string;
  image?: {
    src: string;
    hint: string;
  };
}

const soldData: SoldItem[] = [
    { id: 1, name: 'Branded T-shirt', dateSold: '20 Jun 2024', price: '$10.00' },
    { id: 2, name: 'Vintage Jeans', dateSold: '19 Jun 2024', price: '$25.00' },
    { id: 3, name: 'Nike Sneakers', dateSold: '17 Jun 2024', price: '$85.00' },
    { id: 4, name: 'Graphic Hoodie', dateSold: '15 Jun 2024', price: '$40.00' },
    { id: 5, name: 'Leather Jacket', dateSold: '12 Jun 2024', price: '$150.00' },
];

const staticSoldData: SoldItem[] = [
    { id: 6, name: 'Summer Dress', dateSold: '10 May 2024', price: '$35.00' },
    { id: 7, name: 'Fedora Hat', dateSold: '08 May 2024', price: '$18.00' },
    { id: 8, name: 'Denim Shorts', dateSold: '05 May 2024', price: '$22.00' },
    { id: 9, name: 'Flowy Blouse', dateSold: '02 May 2024', price: '$30.00' },
    { id: 10, name: 'Ankle Boots', dateSold: '01 May 2024', price: '$60.00' },
];


const SoldItemRow = ({ item }: { item: SoldItem }) => (
    <div className="flex items-center gap-4 py-4">
        <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
            <Shirt className="w-8 h-8 text-muted-foreground" />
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
                <Link href="/simulation" className="absolute bottom-24 right-4 z-20">
                    <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg border animate-spin-slow">
                        <Cog className="h-6 w-6" />
                    </Button>
                </Link>
            </div>
        </div>
    );
}
