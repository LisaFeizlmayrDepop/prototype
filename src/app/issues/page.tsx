
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import FloatingActionButtons from '@/components/floating-action-buttons';
import Image from 'next/image';
import { useSimulation } from '@/contexts/simulation-context';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile' | 'testing';

interface IssueItem {
  id: number;
  respondBy: string;
  item: {
    name: string;
    reason: string;
    image: string;
    imageHint: string;
  };
}

const issueData: IssueItem[] = [
    {
        id: 1,
        respondBy: 'Respond in 8 hrs 32 min',
        item: { 
            name: 'Branded T-shirt', 
            reason: 'Item not as described',
            image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop',
            imageHint: 'patterned t-shirt'
        },
    },
    {
        id: 2,
        respondBy: 'Respond in 1 day 4 hrs',
        item: { 
            name: 'Vintage Jeans', 
            reason: 'Not received',
            image: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=500&h=500&fit=crop',
            imageHint: 'denim jeans'
        },
    },
    {
        id: 3,
        respondBy: 'Respond in 2 days',
        item: { 
            name: 'Nike Sneakers', 
            reason: 'Item not as described',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
            imageHint: 'red sneaker'
        },
    },
    {
        id: 4,
        respondBy: 'Respond in 3 days',
        item: { 
            name: 'Summer Dress', 
            reason: 'Damaged in transit',
            image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=500&fit=crop',
            imageHint: 'summer dress'
        },
    },
    {
        id: 5,
        respondBy: 'Respond in 4 days',
        item: { 
            name: 'Leather Boots', 
            reason: 'Not received',
            image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop',
            imageHint: 'leather boots'
        },
    },
];

const IssueItemCard = ({ item }: { item: IssueItem }) => (
  <Card className="overflow-hidden shadow-none border-0 rounded-none border-b">
    <CardContent className="p-4 flex items-center gap-4">
        <div className="w-16 h-16 bg-muted rounded-md flex-shrink-0 overflow-hidden">
            <Image src={item.item.image} alt={item.item.name} data-ai-hint={item.item.imageHint} width={64} height={64} className="object-cover w-full h-full" />
        </div>
        <div className="flex-grow space-y-3">
            <p className="text-destructive text-xs font-bold">{item.respondBy}</p>
            <div>
                <p className="font-bold text-sm">{item.item.name}</p>
                <p className="text-xs text-muted-foreground">{item.item.reason}</p>
            </div>
            <Button size="sm" className="h-9 bg-foreground text-background hover:bg-foreground/90 font-bold px-4" asChild>
                <Link href="https://depophelp.zendesk.com/hc/en-gb/articles/4417835938577-Resolution-Centre-for-buyers" target="_blank" rel="noopener noreferrer">
                    Respond now
                </Link>
            </Button>
        </div>
    </CardContent>
  </Card>
);


function IssuesPageContent({ onBack }: { onBack: () => void }) {
    const { disputeCount } = useSimulation();
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const showIssues = isMounted && disputeCount > 0;

    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Order issues {showIssues && `(${disputeCount})`}</h1>
            </header>
            
            <main>
              {showIssues ? (
                issueData.slice(0, disputeCount).map(item => (
                  <IssueItemCard item={item} key={item.id} />
                ))
              ) : (
                <div className="text-center p-8 text-muted-foreground">
                    <p>No order issues to resolve.</p>
                </div>
              )}
            </main>
        </div>
    );
}


export default function IssuesRoute() {
    const router = useRouter();

    const handleTabChange = (tabId: Tab) => {
        router.push(`/?tab=${tabId}`);
    };

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-20 scrollbar-hide">
                    <IssuesPageContent onBack={() => router.push('/?tab=profile')} />
                </div>
                <BottomNav activeTab="profile" setActiveTab={handleTabChange} />
                <FloatingActionButtons />
            </div>
        </div>
    );
}

    
