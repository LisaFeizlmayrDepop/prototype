import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Plus, Menu, Star, ChevronRight, SlidersHorizontal, Eye, Upload, Tag } from 'lucide-react';

const userItems = [
    { id: 1, src: 'https://placehold.co/400x400.png', hint: 'orange bandana', views: 141 },
    { id: 2, src: 'https://placehold.co/400x400.png', hint: 'yankees bandana', views: 389 },
    { id: 3, src: 'https://placehold.co/400x400.png', hint: 'super bowl t-shirt', views: 331 },
    { id: 4, src: 'https://placehold.co/400x400.png', hint: 'hip hop t-shirt', views: 658 },
    { id: 5, src: 'https://placehold.co/400x400.png', hint: 'snoopy t-shirt', views: 606 },
    { id: 6, src: 'https://placehold.co/400x400.png', hint: 'deer t-shirt', views: 452 },
];

function ItemGrid({ items }: { items: {id: number, src: string, hint: string, views: number}[] }) {
    return (
        <div className="grid grid-cols-2 gap-px bg-border">
            {items.map((item) => (
                <div key={item.id} className="relative group bg-background">
                    <div className="aspect-square relative">
                        <Image src={item.src} alt={item.hint} data-ai-hint={item.hint} fill className="object-cover" />
                        <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 pointer-events-none">
                            <Eye className="w-3.5 h-3.5" />
                            <span>{item.views}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

const VerifiedIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block ml-1">
        <circle cx="12" cy="12" r="11" fill="#4A90E2"/>
        <path d="M7.5 12.5L10.5 15.5L16.5 9.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)


export default function MyDepopTab() {
  return (
    <div className="animate-fade-in bg-background">
        <header className="p-4">
            <div className="flex justify-between items-center">
                 <h1 className="text-xl font-bold flex items-center">
                    hipsterhut
                    <VerifiedIcon />
                </h1>
                 <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                        <Plus className="w-6 h-6" />
                    </Button>
                    <Button variant="ghost" size="icon">
                        <Menu className="w-6 h-6" />
                    </Button>
                 </div>
            </div>
        </header>

        <nav className="border-b border-border">
            <div className="flex justify-around items-center">
                <Button variant="ghost" className="text-base font-bold text-foreground flex-1 rounded-none border-b-2 border-foreground h-12">Shop</Button>
                <Button variant="ghost" className="text-base text-muted-foreground flex-1 rounded-none h-12 relative">
                    Sold 
                    <span className="absolute top-3.5 ml-12 bg-destructive text-destructive-foreground text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">1</span>
                </Button>
                <Button variant="ghost" className="text-base text-muted-foreground flex-1 rounded-none h-12">Purchases</Button>
                <Button variant="ghost" className="text-base text-muted-foreground flex-1 rounded-none h-12">Likes</Button>
            </div>
        </nav>

        <div className="p-4">
            <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                    <AvatarImage src="https://placehold.co/64x64.png" data-ai-hint="store logo" alt="hipsterhut" />
                    <AvatarFallback>HH</AvatarFallback>
                </Avatar>
                <div className="flex items-center justify-around w-full text-center">
                    <div>
                        <p className="font-bold text-lg">23k</p>
                        <p className="text-sm text-muted-foreground">followers</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg">177</p>
                        <p className="text-sm text-muted-foreground">following</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="flex items-center gap-1">
                            <p className="font-bold text-lg">5</p> 
                            <Star className="w-4 h-4 fill-current" />
                        </div>
                        <p className="text-sm text-muted-foreground">1998 reviews</p>
                    </div>
                </div>
            </div>
            <div className="mt-4 space-y-2">
                 <Badge variant="secondary" className="text-base py-1 px-3 font-normal">
                    <Tag className="w-4 h-4 mr-2"/>
                    4187 sold
                 </Badge>
                <p className="text-sm">Long Island Based Vintage Shop 🗽... <span className="font-bold">more</span></p>
            </div>
        </div>

        <div className="px-4 pb-4">
             <Card className="shadow-md">
                <CardContent className="p-3 flex items-center">
                    <div className="flex-1">
                        <p className="font-bold text-lg">$348<span className="font-medium"> earned</span></p>
                        <p className="text-sm text-muted-foreground">Last 30 days</p>
                    </div>
                    <Separator orientation="vertical" className="h-10 mx-3"/>
                     <div className="flex-1">
                        <p className="font-bold text-lg">$36.6k<span className="font-medium"> potential revenue</span></p>
                        <p className="text-sm text-muted-foreground">From 1527 active listings</p>
                    </div>
                    <ChevronRight className="w-6 h-6 text-muted-foreground" />
                </CardContent>
            </Card>
        </div>

        <div className="px-4 pb-4 flex justify-between items-center">
            <h2 className="font-bold text-lg">Active (1527 listings)</h2>
            <Button variant="outline" size="icon">
                <SlidersHorizontal className="w-5 h-5"/>
            </Button>
        </div>

        <ItemGrid items={userItems} />
        
        <div className="sticky bottom-20 w-full p-4 bg-background/90 backdrop-blur-sm">
             <div className="flex items-center gap-2">
                <Button size="lg" className="w-full font-bold text-base h-12 bg-foreground text-background hover:bg-foreground/90">Bulk actions</Button>
                <Button size="lg" variant="outline" className="h-12 w-16">
                    <Upload className="w-6 h-6"/>
                </Button>
            </div>
        </div>
    </div>
  );
}
