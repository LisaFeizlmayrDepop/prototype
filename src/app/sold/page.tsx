
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useSimulation } from '@/contexts/simulation-context';
import FloatingActionButtons from '@/components/floating-action-buttons';
import Image from 'next/image';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile' | 'testing';

type SoldItemStatus = 'Completed' | 'In transit' | 'Cancelled';

interface SoldItem {
  id: number;
  name: string;
  dateSold: string;
  price: string;
  image: string;
  imageHint: string;
  status: SoldItemStatus;
}

const soldData: SoldItem[] = [
    { id: 1, name: 'Branded T-shirt', dateSold: '20 Jun 2024', price: '$10.00', image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg', imageHint: 'patterned t-shirt', status: 'In transit' },
    { id: 2, name: 'Vintage Jeans', dateSold: '19 Jun 2024', price: '$25.00', image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', imageHint: 'denim jeans', status: 'In transit' },
    { id: 3, name: 'Nike Sneakers', dateSold: '17 Jun 2024', price: '$85.00', image: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg', imageHint: 'red sneaker', status: 'Completed' },
    { id: 4, name: 'Graphic Hoodie', dateSold: '15 Jun 2024', price: '$40.00', image: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg', imageHint: 'black hoodie', status: 'Completed' },
    { id: 5, name: 'Leather Jacket', dateSold: '12 Jun 2024', price: '$150.00', image: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg', imageHint: 'leather jacket', status: 'Cancelled' },
];

const staticSoldData: SoldItem[] = [
    { id: 6, name: 'Summer Dress', dateSold: '10 May 2024', price: '$35.00', image: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg', imageHint: 'summer dress', status: 'Completed' },
    { id: 7, name: 'Fedora Hat', dateSold: '08 May 2024', price: '$18.00', image: 'https://media-photos.depop.com/r1/24152143/2433415968_9a75e370671e4428b6d15ba8f1b0c49f/P0.jpg', imageHint: 'fedora hat', status: 'Completed' },
    { id: 8, name: 'Denim Shorts', dateSold: '05 May 2024', price: '$22.00', image: 'https://media-photos.depop.com/b1/24488266/2751195471_5e55028ca57f49c48cf18a1ed9db97ee/P0.jpg', imageHint: 'denim shorts', status: 'Completed' },
    { id: 9, name: 'Flowy Blouse', dateSold: '02 May 2024', price: '$30.00', image: 'https://media-photos.depop.com/b1/24152143/2333051779_62165bd3e6354363baeac7479edd55d7/P0.jpg', imageHint: 'flowy blouse', status: 'Completed' },
    { id: 10, name: 'Ankle Boots', dateSold: '01 May 2024', price: '$60.00', image: 'https://media-photos.depop.com/b1/24152143/2494050065_05abde56c2994481a811361215d56fdf/P0.jpg', imageHint: 'ankle boots', status: 'Completed' },
];


const SoldItemRow = ({ item }: { item: SoldItem }) => {
    const getStatusColor = (status: SoldItemStatus) => {
        switch (status) {
            case 'Completed':
                return 'text-green-600';
            case 'In transit':
                return 'text-blue-600';
            case 'Cancelled':
                return 'text-destructive';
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
                <p className="text-xs text-muted-foreground">Sold on {item.dateSold}</p>
                <p className={`text-sm font-bold ${getStatusColor(item.status)}`}>{item.status}</p>
            </div>
            <p className="font-bold text-sm">{item.price}</p>
        </div>
    );
};


function SoldPageContent({ onBack }: { onBack: () => void }) {
    const { saleCount } = useSimulation();
    const [isMounted, setIsMounted] = React.useState(false);
    const [activeFilter, setActiveFilter] = React.useState('All');
    
    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const simulatedItems = isMounted ? soldData.slice(0, saleCount) : [];
    const allItems = [...simulatedItems, ...staticSoldData];
    
    const filteredItems = allItems.filter(item => {
        if (activeFilter === 'All') return true;
        return item.status === activeFilter;
    });

    const filters = ['All', 'In transit', 'Cancelled', 'Completed'];

    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Sold</h1>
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
                                <SoldItemRow item={item} />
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

    
