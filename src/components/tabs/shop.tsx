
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
import { logButtonClick } from '@/lib/logger';

const listings = [
    { 
      id: 0, 
      type: 'repop',
      src: "https://media-photos.depop.com/b1/24152143/2471709983_6fbcb1f4e61a4d0088c7c411f55652bc/P0.jpg", 
      hint: "checkered jacket", 
    },
    { 
      id: 1, 
      type: 'listing',
      src: "https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg", 
      hint: "orange bandana", 
      views: 141,
      discount: true
    },
    { 
      id: 3, 
      type: 'listing',
      src: "https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg", 
      hint: "blue t-shirt", 
      views: 331,
      discount: true
    },
];

const soldListings = [
    { id: 4, src: "https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg", hint: "graphic t-shirt", views: "4.6k", discount: true },
    { id: 5, src: "https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg", hint: 'black t-shirt', views: "2.8k", discount: true },
    { id: 6, src: "https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg", hint: "nature t-shirt", views: "3.9k", discount: true },
    { id: 7, src: "https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg", hint: "white t-shirt", views: "1.2k", discount: false },
    { id: 8, src: "https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg", hint: "black hoodie", views: "5.1k", discount: true },
    { id: 9, src: "https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg", hint: "red sneakers", views: "8.8k", discount: false },
];

export default function ShopTab() {
    return (
        <div className="animate-fade-in bg-background">

            <div className="px-4 py-4">
                <Card className="overflow-hidden shadow-none border rounded-lg">
                    <CardContent className="p-3 flex items-center justify-between cursor-pointer hover:bg-accent">
                       <div className="flex items-center gap-4">
                            <div>
                                <p className="font-bold text-sm">£0 <span className="text-xs font-normal text-muted-foreground">earned</span></p>
                                <p className="text-xs text-muted-foreground">Last 30 days</p>
                            </div>
                            <div className="w-px h-10 bg-border"></div>
                            <div>
                                <p className="font-bold text-sm">£21 <span className="text-xs font-normal text-muted-foreground">potential revenue</span></p>
                                <p className="text-xs text-muted-foreground">From 2 active listings</p>
                            </div>
                       </div>
                       <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </CardContent>
                </Card>
            </div>
            
            <div className="p-4 flex justify-between items-center">
                <h2 className="font-bold text-base">Active (2 listings)</h2>
                <Button variant="outline" size="icon" className="h-9 w-9">
                    <SlidersHorizontal className="w-4 h-4" />
                </Button>
            </div>

            <main className="grid grid-cols-3 gap-px bg-border">
                {listings.map(item => (
                    <div key={item.id} className="relative aspect-square bg-background group">
                        <Image src={item.src} alt={item.hint} data-ai-hint={item.hint} fill className="object-cover" />
                        
                        {item.type === 'repop' && (
                            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white text-center p-2">
                                <p className="font-bold text-sm">Relist your purchases</p>
                                <Button variant="secondary" className="mt-2 rounded-full h-8 px-4 bg-white text-black hover:bg-neutral-200">Repop</Button>
                            </div>
                        )}
                        
                        {item.type === 'listing' && (
                            <>
                                {item.discount && (
                                    <div className="absolute top-1 left-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-sm">%</div>
                                )}
                                {item.views && (
                                    <div className="absolute bottom-1 right-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                        <Eye className="w-3 h-3" />
                                        <span>{item.views}</span>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                ))}
            </main>

            <div className="p-4 flex justify-between items-center mt-4">
                <h2 className="font-bold text-base">Sold items</h2>
            </div>
            
            <section className="grid grid-cols-3 gap-px bg-border">
                {soldListings.map(item => (
                    <div key={item.id} className="relative aspect-square bg-background group">
                        <Image src={item.src} alt={item.hint} data-ai-hint={item.hint} fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <p className="text-white font-bold text-lg tracking-widest">SOLD</p>
                        </div>
                        {item.discount && (
                            <div className="absolute top-1 left-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-sm">%</div>
                        )}
                        <div className="absolute bottom-1 right-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span>{item.views}</span>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
}
