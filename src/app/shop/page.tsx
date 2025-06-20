
"use client";

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { Plus, Menu, SlidersHorizontal, Eye, Star, CheckCircle, Tag, ChevronRight, ChevronLeft } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from '@/components/ui/card';

const listings = [
    { id: 1, src: "https://images.unsplash.com/photo-1619485188830-449776999a94?w=500&h=500&fit=crop", hint: "orange bandana", views: 141 },
    { id: 2, src: "https://images.unsplash.com/photo-1594252159518-84233810c3b5?w=500&h=500&fit=crop", hint: "baseball bandana", views: 389 },
    { id: 3, src: "https://images.unsplash.com/photo-1593726852409-3c8734252b48?w=500&h=500&fit=crop", hint: "yellow t-shirt", views: 331 },
    { id: 4, src: "https://images.unsplash.com/photo-1622470438338-e69c5365e63b?w=500&h=500&fit=crop", hint: "blue t-shirt", views: 658 },
    { id: 5, src: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop", hint: "red t-shirt", views: 606 },
    { id: 6, src: "https://images.unsplash.com/photo-1554970258-236582313674?w=500&h=500&fit=crop", hint: "nature t-shirt", views: 452 },
    { id: 7, src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop", hint: "white t-shirt", views: 720 },
    { id: 8, src: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=500&fit=crop", hint: "black hoodie", views: 510 },
];

function ShopPageContent({ onBack }: { onBack: () => void }) {
    return (
        <div className="animate-fade-in bg-background">
            <header className="relative p-4 flex items-center justify-center border-b">
                <div className="absolute left-2">
                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={onBack}>
                        <ChevronLeft className="w-6 h-6" />
                    </Button>
                </div>
                <div className="flex items-center gap-2">
                    <h1 className="text-xl font-bold">hipsterhut</h1>
                    <CheckCircle className="w-5 h-5 text-blue-500 fill-blue-500 text-white" />
                </div>
                <div className="absolute right-2 flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-9 w-9"><Plus className="w-5 h-5" /></Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9"><Menu className="w-5 h-5" /></Button>
                </div>
            </header>

            <div className="px-4 pb-3 border-b">
                <div className="flex justify-around items-center text-sm font-bold text-muted-foreground">
                    <button className="text-foreground border-b-2 border-foreground pb-2 px-2">Shop</button>
                    <button className="relative pb-2 px-2">
                        Sold
                        <span className="absolute top-0 -right-1 text-xs bg-red-500 text-white rounded-full h-4 w-4 flex items-center justify-center">1</span>
                    </button>
                    <button className="pb-2 px-2">Purchases</button>
                    <button className="pb-2 px-2">Likes</button>
                </div>
            </div>

            <div className="p-4">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src="https://placehold.co/64x64/d1d5db/1f2937.png?text=HH" data-ai-hint="logo initial" alt="hipsterhut" />
                            <AvatarFallback>HH</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-px">
                           <CheckCircle className="w-5 h-5 text-blue-500 fill-blue-500 text-white" />
                        </div>
                    </div>
                    <div className="flex-grow flex justify-around items-center text-center">
                        <div>
                            <p className="font-bold text-lg">23k</p>
                            <p className="text-xs text-muted-foreground">followers</p>
                        </div>
                        <div>
                            <p className="font-bold text-lg">177</p>
                            <p className="text-xs text-muted-foreground">following</p>
                        </div>
                        <div>
                            <div className="flex items-center gap-1 justify-center">
                                <p className="font-bold text-lg">5</p>
                                <Star className="w-4 h-4 fill-current text-current" />
                            </div>
                            <p className="text-xs text-muted-foreground">1998 reviews</p>
                        </div>
                    </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm bg-muted px-3 py-1.5 rounded-full w-fit">
                    <Tag className="w-4 h-4 text-muted-foreground" />
                    <span className="font-semibold">4187 sold</span>
                </div>
                <p className="mt-3 text-sm">
                    Long Island Based Vintage Shop 🗽... <button className="font-bold">more</button>
                </p>
            </div>

            <div className="px-4">
                <Card className="overflow-hidden shadow-sm border rounded-lg">
                    <CardContent className="p-3 flex items-center justify-between cursor-pointer hover:bg-accent">
                       <div className="flex items-center gap-4">
                            <div>
                                <p className="font-bold text-base">$348 <span className="text-sm font-normal text-muted-foreground">earned</span></p>
                                <p className="text-xs text-muted-foreground">Last 30 days</p>
                            </div>
                            <div className="w-px h-10 bg-border"></div>
                            <div>
                                <p className="font-bold text-base">$36.6k <span className="text-sm font-normal text-muted-foreground">potential revenue</span></p>
                                <p className="text-xs text-muted-foreground">From 1527 active listings</p>
                            </div>
                       </div>
                       <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </CardContent>
                </Card>
            </div>
            
            <div className="p-4 flex justify-between items-center">
                <h2 className="font-bold text-lg">Active (1527 listings)</h2>
                <Button variant="outline" size="icon" className="h-9 w-9">
                    <SlidersHorizontal className="w-4 h-4" />
                </Button>
            </div>

            <main className="grid grid-cols-2 gap-px bg-border">
                {listings.map(item => (
                    <div key={item.id} className="relative aspect-square bg-background">
                        <Image src={item.src} alt={item.hint} data-ai-hint={item.hint} fill className="object-cover" />
                        <div className="absolute bottom-1 right-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span>{item.views}</span>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
}

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

export default function ShopRoute() {
    const router = useRouter();

    const handleTabChange = (tabId: Tab) => {
        router.push(`/?tab=${tabId}`);
    };

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-20 scrollbar-hide">
                    <ShopPageContent onBack={() => router.push('/?tab=profile')} />
                </div>
                <BottomNav activeTab="profile" setActiveTab={handleTabChange} />
            </div>
        </div>
    );
}
