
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

interface PurchaseItem {
  id: number;
  name: string;
  datePurchased: string;
  price: string;
  seller: string;
  image: string;
  imageHint: string;
}

const staticPurchaseData: PurchaseItem[] = [
    { id: 3, name: 'Red Sneakers', datePurchased: '17 Jun 2024', price: '£42.00', seller: 'seller3', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop', imageHint: 'red sneaker' },
    { id: 4, name: 'Striped Shirt', datePurchased: '15 Jun 2024', price: '£15.00', seller: 'seller4', image: 'https://images.unsplash.com/photo-1516762689617-e1cff2b4b94f?w=500&h=500&fit=crop', imageHint: 'striped shirt' },
    { id: 5, name: 'Designer Handbag', datePurchased: '12 Jun 2024', price: '£90.00', seller: 'seller5', image: 'https://images.unsplash.com/photo-1593769654542-a791c1072a39?w=500&h=500&fit=crop', imageHint: 'handbag' },
];

const simulatedPurchaseData: PurchaseItem[] = [
    { id: 27, name: 'Graphic T-shirt', datePurchased: '21 Jun 2024', price: '$28.00', seller: 'retrorevival', image: 'https://images.unsplash.com/photo-1574281392454-3ea54a54a4a2?w=500&h=500&fit=crop', imageHint: 'graphic t-shirt' },
    { id: 28, name: 'Colorful Sneakers', datePurchased: '21 Jun 2024', price: '$65.00', seller: 'urbanthreads', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&h=500&fit=crop', imageHint: 'colorful sneakers' },
    { id: 29, name: 'Denim Shorts', datePurchased: '21 Jun 2024', price: '$45.00', seller: 'stylesource', image: 'https://images.unsplash.com/photo-1596755094514-7e842b8e9d29?w=500&h=500&fit=crop', imageHint: 'denim shorts' },
    { id: 30, name: 'Leather Handbag', datePurchased: '21 Jun 2024', price: '$120.00', seller: 'chicfinds', image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=500&h=500&fit=crop', imageHint: 'leather handbag' },
    { id: 31, name: 'Grey Tracksuit', datePurchased: '21 Jun 2024', price: '$32.00', seller: 'nextup', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&h=500&fit=crop', imageHint: 'grey tracksuit' },
];


const PurchaseItemRow = ({ item }: { item: PurchaseItem }) => (
    <div className="flex items-center gap-4 py-4">
        <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden">
            <Image src={item.image} alt={item.name} data-ai-hint={item.imageHint} width={64} height={64} className="object-cover w-full h-full" />
        </div>
        <div className="flex-grow">
            <p className="font-bold text-sm">{item.name}</p>
            <p className="text-xs text-muted-foreground">Bought from {item.seller} on {item.datePurchased}</p>
        </div>
        <p className="font-bold text-sm">{item.price}</p>
    </div>
);


function PurchasesPageContent({ onBack }: { onBack: () => void }) {
    const { purchaseCount } = useSimulation();
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const simulatedItems = isMounted ? simulatedPurchaseData.slice(0, purchaseCount) : [];
    const itemsToDisplay = [...simulatedItems, ...staticPurchaseData];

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
                    {itemsToDisplay.map((item, index) => (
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
                <FloatingActionButtons />
            </div>
        </div>
    );
}

    
