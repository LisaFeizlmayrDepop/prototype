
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
type PurchaseItemStatus = 'Awaiting shipment' | 'In transit' | 'Delivered';

interface PurchaseItem {
  id: number;
  name: string;
  datePurchased: string;
  price: string;
  seller: string;
  image: string;
  imageHint: string;
  status: PurchaseItemStatus;
}

const staticPurchaseData: PurchaseItem[] = [
    { id: 3, name: 'Red Sneakers', datePurchased: '17 Jun 2024', price: '£42.00', seller: 'seller3', image: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg', imageHint: 'red sneaker', status: 'Awaiting shipment' },
    { id: 4, name: 'Striped Shirt', datePurchased: '15 Jun 2024', price: '£15.00', seller: 'seller4', image: 'https://media-photos.depop.com/b1/24152143/2333051779_62165bd3e6354363baeac7479edd55d7/P0.jpg', imageHint: 'striped shirt', status: 'In transit' },
    { id: 5, name: 'Designer Handbag', datePurchased: '12 Jun 2024', price: '£90.00', seller: 'seller5', image: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg', imageHint: 'handbag', status: 'Delivered' },
];

const simulatedPurchaseData: PurchaseItem[] = [
    { id: 27, name: 'Graphic T-shirt', datePurchased: '21 Jun 2024', price: '$28.00', seller: 'retrorevival', image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg', imageHint: 'graphic t-shirt', status: 'Awaiting shipment' },
    { id: 28, name: 'Colorful Sneakers', datePurchased: '21 Jun 2024', price: '$65.00', seller: 'urbanthreads', image: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg', imageHint: 'colorful sneakers', status: 'Awaiting shipment' },
    { id: 29, name: 'Denim Shorts', datePurchased: '21 Jun 2024', price: '$45.00', seller: 'stylesource', image: 'https://media-photos.depop.com/b1/24488266/2751195471_5e55028ca57f49c48cf18a1ed9db97ee/P0.jpg', imageHint: 'denim shorts', status: 'Delivered' },
    { id: 30, name: 'Leather Handbag', datePurchased: '21 Jun 2024', price: '$120.00', seller: 'chicfinds', image: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg', imageHint: 'leather handbag', status: 'In transit' },
    { id: 31, name: 'Grey Tracksuit', datePurchased: '21 Jun 2024', price: '$32.00', seller: 'nextup', image: 'https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg', imageHint: 'grey tracksuit', status: 'Awaiting shipment' },
];


const PurchaseItemRow = ({ item }: { item: PurchaseItem }) => {
    const getStatusColor = (status: PurchaseItemStatus) => {
        switch (status) {
            case 'Delivered':
                return 'text-green-600';
            case 'In transit':
                return 'text-blue-600';
            case 'Awaiting shipment':
                return 'text-orange-500';
            default:
                return 'text-muted-foreground';
        }
    };
    return (
        <div className="flex items-center gap-4 py-4">
            <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden">
                <Image src={item.image} alt={item.name} data-ai-hint={item.imageHint} width={64} height={64} className="object-cover w-full h-full" />
            </div>
            <div className="flex-grow">
                <p className="font-bold text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">Bought from {item.seller} on {item.datePurchased}</p>
                <p className={`text-sm font-bold ${getStatusColor(item.status)}`}>{item.status}</p>
            </div>
            <p className="font-bold text-sm">{item.price}</p>
        </div>
    );
};


function PurchasesPageContent({ onBack }: { onBack: () => void }) {
    const { purchaseCount } = useSimulation();
    const [isMounted, setIsMounted] = React.useState(false);
    const [activeFilter, setActiveFilter] = React.useState('All');

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const simulatedItems = isMounted ? simulatedPurchaseData.slice(0, purchaseCount) : [];
    const allItems = [...simulatedItems, ...staticPurchaseData];

    const filteredItems = allItems.filter(item => {
        if (activeFilter === 'All') return true;
        return item.status === activeFilter;
    });
    
    const filters: (PurchaseItemStatus | 'All')[] = ['All', 'Awaiting shipment', 'In transit', 'Delivered'];

    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Purchases</h1>
            </header>
            
            <div className="p-4 border-b">
                <div className="flex gap-2 flex-wrap">
                    {filters.map(filter => (
                        <Button 
                            key={filter} 
                            variant={activeFilter === filter ? 'default' : 'outline'}
                            size="sm"
                            className="rounded-full"
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </Button>
                    ))}
                </div>
            </div>

            <main className="px-4">
                 <div>
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item, index) => (
                            <React.Fragment key={item.id}>
                               {index > 0 && <Separator />}
                               <PurchaseItemRow item={item} />
                            </React.Fragment>
                        ))
                    ) : (
                         <div className="text-center p-8 text-muted-foreground">
                            <p>No items found for this filter.</p>
                        </div>
                    )}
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

    
