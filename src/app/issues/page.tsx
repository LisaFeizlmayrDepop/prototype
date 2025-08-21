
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
            image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
            imageHint: 'patterned t-shirt'
        },
    },
    {
        id: 2,
        respondBy: 'Respond in 1 day 4 hrs',
        item: { 
            name: 'Vintage Jeans', 
            reason: 'Not received',
            image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
            imageHint: 'denim jeans'
        },
    },
    {
        id: 3,
        respondBy: 'Respond in 2 days',
        item: { 
            name: 'Nike Sneakers', 
            reason: 'Item not as described',
            image: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg',
            imageHint: 'red sneaker'
        },
    },
    {
        id: 4,
        respondBy: 'Respond in 3 days',
        item: { 
            name: 'Summer Dress', 
            reason: 'Damaged in transit',
            image: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg',
            imageHint: 'summer dress'
        },
    },
    {
        id: 5,
        respondBy: 'Respond in 4 days',
        item: { 
            name: 'Leather Boots', 
            reason: 'Not received',
            image: 'https://media-photos.depop.com/b1/24152143/2494050065_05abde56c2994481a811361215d56fdf/P0.jpg',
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
                <p className="font-bold text-base">{item.item.name}</p>
                <p className="text-sm text-muted-foreground">{item.item.reason}</p>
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

    
