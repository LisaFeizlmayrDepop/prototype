
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft, ArrowUpRight, Cog } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

interface Transaction {
  id: number;
  type: 'sale' | 'payout' | 'fee';
  description: string;
  date: string;
  amount: string;
  isPositive: boolean;
}

const transactionData: Transaction[] = [
    { id: 1, type: 'sale', description: 'Sale: Branded T-shirt', date: '20 Jun 2024', amount: '+$10.00', isPositive: true },
    { id: 2, type: 'sale', description: 'Sale: Vintage Jeans', date: '19 Jun 2024', amount: '+$25.00', isPositive: true },
    { id: 3, type: 'payout', description: 'Payout to your bank', date: '18 Jun 2024', amount: '-$50.00', isPositive: false },
    { id: 4, type: 'fee', description: 'Depop fee', date: '18 Jun 2024', amount: '-$1.50', isPositive: false },
    { id: 5, type: 'sale', description: 'Sale: Nike Sneakers', date: '17 Jun 2024', amount: '+$85.00', isPositive: true },
];

const TransactionItem = ({ transaction }: { transaction: Transaction }) => (
    <div className="flex justify-between items-center py-4">
        <div>
            <p className="font-semibold text-sm">{transaction.description}</p>
            <p className="text-xs text-muted-foreground">{transaction.date}</p>
        </div>
        <p className={`font-bold text-sm ${transaction.isPositive ? 'text-green-600' : 'text-foreground'}`}>{transaction.amount}</p>
    </div>
);


function BalancePageContent({ onBack }: { onBack: () => void }) {
    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Balance</h1>
            </header>
            
            <main className="p-4 space-y-6">
              <Card>
                <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Available balance</p>
                    <div className="flex justify-between items-center mt-2">
                        <p className="text-3xl font-bold">$68.50</p>
                        <Button className="font-bold bg-foreground text-background hover:bg-foreground/90">
                            Withdraw
                            <ArrowUpRight className="w-4 h-4 ml-2"/>
                        </Button>
                    </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="text-lg font-bold">Transactions</h2>
                <div className="mt-2">
                    {transactionData.map((item, index) => (
                        <React.Fragment key={item.id}>
                           {index > 0 && <Separator />}
                           <TransactionItem transaction={item} />
                        </React.Fragment>
                    ))}
                </div>
              </div>
            </main>
        </div>
    );
}


export default function BalanceRoute() {
    const router = useRouter();

    const handleTabChange = (tabId: Tab) => {
        router.push(`/?tab=${tabId}`);
    };

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-20 scrollbar-hide">
                    <BalancePageContent onBack={() => router.push('/?tab=profile')} />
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
