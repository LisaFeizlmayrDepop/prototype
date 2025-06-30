
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { X, Copy, Folder, Camera, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function SellTab() {
    const router = useRouter();
    const [description, setDescription] = useState('');
    const MAX_DESC_LENGTH = 1000;

    return (
        <div className="bg-white flex flex-col h-full animate-fade-in relative">
             <header className="sticky top-0 bg-white/95 backdrop-blur-sm z-20 p-2.5 flex items-center justify-between border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => router.push('/?tab=home')}>
                    <X className="w-6 h-6" />
                </Button>
                <h1 className="text-base font-bold">Sell an item</h1>
                <div className="flex items-center">
                    <Button variant="ghost" size="icon" className="h-9 w-9">
                        <Copy className="w-5 h-5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9">
                        <Folder className="w-5 h-5 text-muted-foreground" />
                    </Button>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-4 space-y-6 pb-24 scrollbar-hide">
                <div className="space-y-3">
                    <div className="flex overflow-x-auto gap-3 pb-2 -mx-4 px-4 scrollbar-hide">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-20 h-20 flex-shrink-0 border-2 border-dashed border-neutral-300 rounded-md flex items-center justify-center">
                                <div className="relative">
                                    <Camera className="w-8 h-8 text-neutral-400" />
                                    <div className="absolute -top-1 -right-1 bg-black text-white rounded-full w-4 h-4 flex items-center justify-center text-xs font-bold border-2 border-white">
                                        +
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button variant="link" className="text-blue-600 p-0 h-auto text-sm font-bold">Read our photo tips</Button>
                </div>
                
                <Separator />

                <div className="space-y-2">
                    <h2 className="text-lg font-bold">Description</h2>
                    <Textarea 
                        placeholder="e.g. small grey Nike t-shirt, only worn a few times" 
                        className="min-h-[100px] text-sm border-neutral-300 focus-visible:ring-black"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        maxLength={MAX_DESC_LENGTH}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Hashtags: 5</span>
                        <span>{description.length}/{MAX_DESC_LENGTH}</span>
                    </div>
                </div>

                <Separator />

                <div className="space-y-5">
                    <h2 className="text-lg font-bold">Info</h2>
                    <div className="flex justify-between items-center">
                        <p className="text-base">Category</p>
                        <Button variant="outline" className="rounded-full text-sm font-normal px-6 border-neutral-300">Select</Button>
                    </div>
                    <div className="flex justify-between items-center">
                        <p className="text-base">Brand</p>
                        <Button variant="outline" className="rounded-full text-sm font-normal px-6 border-neutral-300">Select</Button>
                    </div>
                    <div className="flex justify-between items-center">
                        <p className="text-base">Condition</p>
                        <Button variant="outline" className="rounded-full text-sm font-normal px-6 border-neutral-300">Select</Button>
                    </div>
                </div>

                <Separator />

                <div className="space-y-3">
                    <h2 className="text-lg font-bold">Price</h2>
                    <div className="relative flex items-center">
                        <span className="absolute left-3 text-base text-muted-foreground">£</span>
                        <Input 
                            placeholder="0.00" 
                            className="pl-7 text-base border-neutral-300 focus-visible:ring-black h-12"
                        />
                    </div>
                    <div className="bg-blue-100 border-none text-blue-900 p-2.5 rounded-lg flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                            <span role="img" aria-label="party popper">🎉</span>
                            <p className="font-semibold">No selling fees</p>
                            <a href="#" className="underline font-semibold">More info</a>
                        </div>
                        <Button variant="ghost" size="icon" className="h-6 w-6 text-blue-900 hover:bg-blue-200">
                            <X className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                <Separator />
                
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-bold">Shipping</h2>
                        <Button variant="link" className="text-blue-600 p-0 h-auto text-sm font-bold">Change</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">You can change your shipping method in your shipping settings.</p>

                    <div className="pt-2">
                        <button className="flex justify-between items-center w-full py-3">
                            <p className="text-base">Parcel size</p>
                            <div className="flex items-center text-muted-foreground text-base">
                                <span>Select</span>
                                <ChevronRight className="w-5 h-5 ml-2 text-muted-foreground/70" />
                            </div>
                        </button>
                        <Separator/>
                        <button className="flex justify-between items-center w-full py-3">
                            <p className="text-base">Worldwide</p>
                            <div className="flex items-center text-muted-foreground text-base">
                                <span>Optional</span>
                                <ChevronRight className="w-5 h-5 ml-2 text-muted-foreground/70" />
                            </div>
                        </button>
                        <Separator/>
                        <button className="flex justify-between items-center w-full py-3">
                            <p className="text-base">Shipping from</p>
                            <div className="flex items-center text-muted-foreground text-base">
                                <span>London, GB</span>
                                <ChevronRight className="w-5 h-5 ml-2 text-muted-foreground/70" />
                            </div>
                        </button>
                    </div>
                </div>
            </main>

            <footer className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white/95 backdrop-blur-sm z-10">
                <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" size="lg" className="h-12 rounded-full font-bold text-base border-neutral-300">Save to drafts</Button>
                    <Button size="lg" className="h-12 rounded-full font-bold text-base bg-black text-white hover:bg-black/90">Post listing</Button>
                </div>
            </footer>
        </div>
    );
}
