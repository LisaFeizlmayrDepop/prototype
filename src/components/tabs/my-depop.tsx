import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings } from 'lucide-react';

const userItems = [
    { id: 1, src: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=400&h=500&fit=crop', hint: 'leather jacket', price: '$150' },
    { id: 2, src: 'https://images.unsplash.com/photo-1586716402221-98711464a034?w=400&h=500&fit=crop', hint: 'band t-shirt', price: '$25' },
];

const savedItems = [
    { id: 3, src: 'https://images.unsplash.com/photo-1602293589914-9e19a9da2564?w=400&h=500&fit=crop', hint: 'designer jeans', price: '$120' },
    { id: 4, src: 'https://images.unsplash.com/photo-1614619233034-75e158654854?w=400&h=500&fit=crop', hint: 'y2k top', price: '$45' },
    { id: 5, src: 'https://images.unsplash.com/photo-1516478177764-9fe567e9777d?w=400&h=500&fit=crop', hint: 'sneakers shoes', price: '$150' },
    { id: 6, src: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop', hint: 'graphic tee', price: '$30' },
];

function ItemGrid({ items }: { items: {id: number, src: string, hint: string, price: string}[] }) {
    return (
        <div className="grid grid-cols-3 gap-1 p-1">
            {items.map((item) => (
                <Card key={item.id} className="overflow-hidden border-none shadow-none rounded-none">
                    <CardContent className="p-0">
                        <div className="aspect-square relative">
                            <Image src={item.src} alt={item.hint} data-ai-hint={item.hint} fill className="object-cover" />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

export default function MyDepopTab() {
  return (
    <div className="animate-fade-in">
        <header className="p-4 border-b">
            <div className="flex justify-between items-center mb-4">
                 <h1 className="text-xl font-bold font-headline">@username</h1>
                 <Button variant="ghost" size="icon">
                    <Settings className="w-5 h-5" />
                 </Button>
            </div>
            <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20 border-2 border-primary">
                    <AvatarImage src="https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?w=80&h=80&fit=crop&q=80" alt="User Name" />
                    <AvatarFallback>UN</AvatarFallback>
                </Avatar>
                <div className="flex items-center justify-around w-full text-center">
                    <div>
                        <p className="font-bold text-lg">12</p>
                        <p className="text-sm text-muted-foreground">Listings</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg">1.2k</p>
                        <p className="text-sm text-muted-foreground">Followers</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg">345</p>
                        <p className="text-sm text-muted-foreground">Following</p>
                    </div>
                </div>
            </div>
            <div className="mt-4">
                <h2 className="font-bold">User Name</h2>
                <p className="text-sm text-muted-foreground">Digital creator ✨ All items are final sale.</p>
            </div>
            <Button variant="outline" className="w-full mt-4 font-bold">Edit profile</Button>
        </header>
        <Tabs defaultValue="items" className="w-full">
            <TabsList className="grid w-full grid-cols-2 rounded-none border-b h-14 bg-transparent p-0">
                <TabsTrigger value="items" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none text-base h-full data-[state=active]:text-primary font-bold">Items</TabsTrigger>
                <TabsTrigger value="saved" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none text-base h-full data-[state=active]:text-primary font-bold">Saved</TabsTrigger>
            </TabsList>
            <TabsContent value="items" className="m-0">
                <ItemGrid items={userItems} />
            </TabsContent>
            <TabsContent value="saved" className="m-0">
                <ItemGrid items={savedItems} />
            </TabsContent>
        </Tabs>
    </div>
  );
}
