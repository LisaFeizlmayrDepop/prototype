
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft, Shirt, Cog } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

interface PurchaseItem {
  id: number;
  name: string;
  datePurchased: string;
  price: string;
  seller: string;
}

const purchaseData: PurchaseItem[] = [
    { id: 1, name: 'Fedora Hat', datePurchased: '20 Jun 2024', price: '£18.00', seller: 'seller' },
    { id: 2, name: 'Streetwear Outfit', datePurchased: '19 Jun 2024', price: '£25.00', seller: 'seller2' },
    { id: 3, name: 'Beige Coat', datePurchased: '17 Jun 2024', price: '£42.00', seller: 'seller3' },
    { id: 4, name: 'Striped Shirt', datePurchased: '15 Jun 2024', price: '£15.00', seller: 'seller4' },
    { id: 5, name: 'Designer Handbag', datePurchased: '12 Jun 2024', price: '£90.00', seller: 'seller5' },
];


const PurchaseItemRow = ({ item }: { item: PurchaseItem }) => (
    <div className="flex items-center gap-4 py-4">
        <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
            <Shirt className="w-8 h-8 text-muted-foreground" />
        </div>
        <div className="flex-grow">
            <p className="font-bold text-sm">{item.name}</p>
            <p className="text-xs text-muted-foreground">Bought from {item.seller} on {item.datePurchased}</p>
        </div>
        <p className="font-bold text-sm">{item.price}</p>
    </div>
);


function PurchasesPageContent({ onBack }: { onBack: () => void }) {
    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Purchases</h1>
            </header>
            
            <main className="px-4">
                 <div>
                    {purchaseData.map((item, index) => (
                        <React.Fragment key={item.id}>
                           {index > 0 && <Separator />}
                           <PurchaseItemRow item={item} />
                        </React.Fragment>
                    ))}
                </div>
            </main>
        </div>
    );
}


export default function PurchasesRoute() {
    const router = useRouter();

    const handleTabChange = (tabId: Tab) => {
        router.push(`/?tab=${tabId}`);
    };

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-20 scrollbar-hide">
                    <PurchasesPageContent onBack={() => router.push('/?tab=profile')} />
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
