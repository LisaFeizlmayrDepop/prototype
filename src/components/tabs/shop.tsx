
"use client";

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { Plus, Menu, SlidersHorizontal, Eye, Star, Check, Tag, ChevronRight, ChevronLeft } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from '@/components/ui/card';
import FloatingActionButtons from '@/components/floating-action-buttons';

const CheckCircle = ({ className }: { className?: string }) => (
    <div className={`relative ${className}`}>
        <div className="w-full h-full rounded-full bg-[#3D37BD]"></div>
        <Check className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 text-white" />
    </div>
);

const listings = [
    { id: 1, src: "https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg", hint: "orange bandana", views: 141 },
    { id: 2, src: "https://media-photos.depop.com/b1/24152143/2471709983_6fbcb1f4e61a4d0088c7c411f55652bc/P0.jpg", hint: "baseball bandana", views: 389 },
    { id: 3, src: "https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg", hint: "blue t-shirt", views: 331 },
    { id: 4, src: "https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg", hint: "graphic t-shirt", views: 658 },
    { id: 5, src: "https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg", hint: 'black t-shirt', views: 606 },
    { id: 6, src: "https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg", hint: "nature t-shirt", views: 452 },
    { id: 7, src: "https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg", hint: "white t-shirt", views: 720 },
    { id: 8, src: "https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg", hint: "black hoodie", views: 510 },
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
                    <h1 className="text-lg font-bold">ayla_vintage</h1>
                    <CheckCircle className="w-5 h-5" />
                </div>
                <div className="absolute right-2 flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-9 w-9"><Plus className="w-5 h-5" /></Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9"><Menu className="w-5 h-5" /></Button>
                </div>
            </header>

            <div className="p-4 border-b">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src="https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg" data-ai-hint="profile avatar" alt="ayla_vintage" />
                            <AvatarFallback>AV</AvatarFallback>
                        </Avatar>
                        
                    </div>
                    <div className="flex-grow flex justify-around items-center text-center">
                        <div>
                            <p className="font-bold text-lg">23k</p>
                            <p className="text-sm text-muted-foreground">followers</p>
                        </div>
                        <div>
                            <p className="font-bold text-lg">177</p>
                            <p className="text-sm text-muted-foreground">following</p>
                        </div>
                        <div>
                            <div className="flex items-center gap-1 justify-center">
                                <p className="font-bold text-lg">5</p>
                                <Star className="w-4 h-4 fill-current text-current" />
                            </div>
                            <p className="text-sm text-muted-foreground">1998 reviews</p>
                        </div>
                    </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs bg-muted px-3 py-1.5 rounded-full w-fit">
                    <Tag className="w-4 h-4 text-muted-foreground" />
                    <span className="font-semibold">4187 sold</span>
                </div>
                <p className="mt-3 text-sm">
                    Long Island Based Vintage Shop 🗽... <button className="font-bold">more</button>
                </p>
            </div>

            <div className="px-4 py-4">
                <Card className="overflow-hidden shadow-sm border rounded-lg">
                    <CardContent className="p-3 flex items-center justify-between cursor-pointer hover:bg-accent">
                       <div className="flex items-center gap-4">
                            <div>
                                <p className="font-bold text-lg">$348 <span className="text-sm font-normal text-muted-foreground">earned</span></p>
                                <p className="text-sm text-muted-foreground">Last 30 days</p>
                            </div>
                            <div className="w-px h-10 bg-border"></div>
                            <div>
                                <p className="font-bold text-lg">$36.6k <span className="text-sm font-normal text-muted-foreground">potential revenue</span></p>
                                <p className="text-sm text-muted-foreground">From 1527 active listings</p>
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

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile' | 'testing';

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
                <FloatingActionButtons />
            </div>
        </div>
    );
}

    

    