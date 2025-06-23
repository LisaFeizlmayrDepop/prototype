
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronLeft, ShoppingBag, Tag, AlertTriangle, Plus, Minus, CreditCard, MessageSquare, Bell, Heart, Percent } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useSimulation } from '@/contexts/simulation-context';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

function SimulationPageContent({ onBack }: { onBack: () => void }) {
    const { saleCount, setSaleCount, offerCount, setOfferCount, purchaseCount, setPurchaseCount, messageCount, setMessageCount, disputeCount, setDisputeCount, depopMessageCount, setDepopMessageCount, likeCount, setLikeCount, showTestingTab, setShowTestingTab, userType, setUserType } = useSimulation();

    const Counter = ({ count, setCount }: { count: number, setCount: (count: number) => void }) => (
        <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setCount(count - 1)}>
                <Minus className="w-4 h-4" />
            </Button>
            <span className="font-mono text-center w-8 text-sm">{count}</span>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setCount(count + 1)}>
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
                                <span className="text-sm font-medium">new offer from buyer</span>
                            </div>
                            <Counter count={offerCount} setCount={setOfferCount} />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Heart className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm font-medium">Like received</span>
                            </div>
                            <Counter count={likeCount} setCount={setLikeCount} />
                        </div>
                        <Separator />
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <CreditCard className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm font-medium">New Item Purchase</span>
                            </div>
                            <Counter count={purchaseCount} setCount={setPurchaseCount} />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <MessageSquare className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm font-medium">New message received</span>
                            </div>
                            <Counter count={messageCount} setCount={setMessageCount} />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Bell className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm font-medium">Depop message received</span>
                            </div>
                            <Counter count={depopMessageCount} setCount={setDepopMessageCount} />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <AlertTriangle className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm font-medium">Dispute</span>
                            </div>
                            <Counter count={disputeCount} setCount={setDisputeCount} />
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>User Profile</CardTitle>
                        <CardDescription>Switch between different user personas.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup value={userType} onValueChange={(value) => setUserType(value as 'beginner' | 'hvs')} className="gap-4">
                            <div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="beginner" id="beginner" />
                                    <Label htmlFor="beginner">Beginner</Label>
                                </div>
                                <p className="text-xs text-muted-foreground pl-6 mt-1">Shows an empty inbox to simulate a new user experience.</p>
                            </div>
                            <div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="hvs" id="hvs" />
                                    <Label htmlFor="hvs">High Volume Seller (HVS)</Label>
                                </div>
                                <p className="text-xs text-muted-foreground pl-6 mt-1">Shows a populated inbox with various tasks and messages.</p>
                            </div>
                        </RadioGroup>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Feature Flags</CardTitle>
                        <CardDescription>Toggle experimental features.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="testing-tab-switch" className="flex flex-col space-y-1">
                                <span className="font-medium">Show Testing Tab</span>
                                <span className="text-xs font-normal leading-snug text-muted-foreground">
                                    Enable the hidden 'Testing' tab in the bottom navigation.
                                </span>
                            </Label>
                            <Switch
                                id="testing-tab-switch"
                                checked={showTestingTab}
                                onCheckedChange={setShowTestingTab}
                            />
                        </div>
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
