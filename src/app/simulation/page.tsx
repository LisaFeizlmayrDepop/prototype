
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronLeft, ShoppingBag, Tag, AlertTriangle, Plus, Minus } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

function SimulationPageContent({ onBack }: { onBack: () => void }) {
    const [saleCount, setSaleCount] = useState(0);
    const [offerCount, setOfferCount] = useState(0);
    const [alertCount, setAlertCount] = useState(0);

    const Counter = ({ count, setCount }: { count: number, setCount: React.Dispatch<React.SetStateAction<number>> }) => (
        <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setCount(c => Math.max(0, c - 1))}>
                <Minus className="w-4 h-4" />
            </Button>
            <span className="font-mono text-center w-8 text-sm">{count}</span>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setCount(c => c + 1)}>
                <Plus className="w-4 h-4" />
            </Button>
        </div>
    );


    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Simulation Command Center</h1>
            </header>
            
            <main className="p-4 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Task Management</CardTitle>
                        <CardDescription>Adjust the number of tasks to run in the simulation.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm font-medium">New Item Sale</span>
                            </div>
                            <Counter count={saleCount} setCount={setSaleCount} />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Tag className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm font-medium">New User Offer</span>
                            </div>
                            <Counter count={offerCount} setCount={setOfferCount} />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <AlertTriangle className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm font-medium">System Alert</span>
                            </div>
                            <Counter count={alertCount} setCount={setAlertCount} />
                        </div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Event Log</CardTitle>
                        <CardDescription>Real-time stream of simulation events.</CardDescription>
                    </CardHeader>
                    <CardContent className="bg-muted h-48 rounded-md p-2 font-mono text-xs overflow-y-auto">
                        <p>[11:53:05] Simulation initialized.</p>
                        <p>[11:53:06] Agent 'buyer-1' created.</p>
                        <p>[11:53:07] Agent 'seller-1' listed item 'Vintage Tee'.</p>
                        <p>[11:53:08] Agent 'buyer-1' made offer on 'Vintage Tee'.</p>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}

export default function SimulationRoute() {
    const router = useRouter();

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-4 scrollbar-hide">
                    <SimulationPageContent onBack={() => router.push('/')} />
                </div>
            </div>
        </div>
    );
}
