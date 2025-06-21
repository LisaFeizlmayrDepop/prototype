
"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft, Shirt, Cog } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

interface IssueItem {
  id: number;
  respondBy: string;
  item: {
    name: string;
    reason: string;
  };
}

const issueData: IssueItem[] = [
    {
        id: 1,
        respondBy: 'Respond in 8 hrs 32 min',
        item: { name: 'Branded T-shirt', reason: 'Item not as described' },
    },
    {
        id: 2,
        respondBy: 'Respond in 1 day 4 hrs',
        item: { name: 'Vintage Jeans', reason: 'Not received' },
    },
    {
        id: 3,
        respondBy: 'Respond in 2 days',
        item: { name: 'Nike Sneakers', reason: 'Item not as described' },
    },
];

const ItemPlaceholder = () => (
    <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
        <Shirt className="w-8 h-8 text-muted-foreground" />
    </div>
)

const IssueItemCard = ({ item }: { item: IssueItem }) => (
  <Card className="overflow-hidden shadow-none border-0 rounded-none border-b">
    <CardContent className="p-4 flex items-center gap-4">
        <ItemPlaceholder />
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
    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Order issues</h1>
            </header>
            
            <main>
              {issueData.map(item => (
                <IssueItemCard item={item} key={item.id} />
              ))}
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
                <Link href="/simulation" className="absolute bottom-24 right-4 z-20">
                    <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg border animate-spin-slow">
                        <Cog className="h-6 w-6" />
                    </Button>
                </Link>
            </div>
        </div>
    );
}
