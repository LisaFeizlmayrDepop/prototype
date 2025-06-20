import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from '@/components/ui/input';
import { Heart, Search, ShoppingBag, Tag } from 'lucide-react';

const suggestedItems = [
  { id: 1, src: 'https://images.unsplash.com/photo-1548398835-47f896a66692?w=400&h=500&fit=crop', hint: 'nike sweatshirt', size: 'XL', price: '$25', oldPrice: '$30' },
  { id: 2, src: 'https://images.unsplash.com/photo-1599499820752-9430b307d0f1?w=400&h=500&fit=crop', hint: 'eagles jersey', size: 'L', price: '$40' },
  { id: 3, src: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop', hint: 'blue jacket', size: 'M', price: '$65' },
  { id: 4, src: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop', hint: 'graphic tee', size: 'L', price: '$20' },
];

export default function HomeTab() {
  return (
    <div className="animate-fade-in">
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-3 border-b">
        <div className="flex items-center gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search for anything" className="pl-10 bg-muted border-none rounded-lg text-base h-10" />
          </div>
          <button className="focus:outline-none p-1">
            <Heart className="h-6 w-6 text-foreground" />
          </button>
          <div className="relative">
            <button className="focus:outline-none p-1">
              <ShoppingBag className="h-6 w-6 text-foreground" />
            </button>
            <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground font-bold">2</div>
          </div>
        </div>
      </header>
      
      <main>
        <section className="p-4 border-b">
          <div className="flex justify-between items-baseline mb-2">
            <h2 className="text-lg font-bold">Don't forget to ship</h2>
            <Button variant="link" className="text-foreground p-0 h-auto font-semibold text-sm">See all</Button>
          </div>
          <Card className="shadow-sm border rounded-xl">
            <CardContent className="flex items-center justify-between gap-4 p-4">
              <div className="flex-grow">
                <div className="flex items-center gap-1.5 text-sm font-semibold">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <span>Item sold</span>
                </div>
                <p className="font-bold mt-2 text-base">Vintage NY Jets Sweatshirt</p>
                <p className="text-sm text-muted-foreground">Early ...</p>
                <p className="text-sm font-bold text-green-600 mt-2">Ship now</p>
                <p className="font-bold mt-3 text-base">$27.54</p>
                <Button className="w-full mt-3 bg-gray-900 text-white hover:bg-gray-800 font-bold h-11 text-sm rounded-lg">View order</Button>
              </div>
              <div className="w-28 h-32 relative rounded-lg overflow-hidden shrink-0">
                <Image src="https://images.unsplash.com/photo-1618335492858-35050f204432?w=400&h=500&fit=crop" alt="NY Jets Sweatshirt" data-ai-hint="jets sweatshirt" fill className="object-cover" />
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="p-4">
          <div className="flex justify-between items-baseline mb-3">
            <h2 className="text-lg font-bold">Suggested for you</h2>
            <Button variant="link" className="text-foreground p-0 h-auto font-semibold text-sm">See all</Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {suggestedItems.map((item) => (
              <div key={item.id}>
                <div className="relative mb-1.5">
                  <div className="aspect-[4/5] w-full rounded-lg overflow-hidden bg-muted">
                    <Image src={item.src} alt={item.hint} data-ai-hint={item.hint} fill className="object-cover" />
                  </div>
                  <Button size="icon" variant="ghost" className="absolute top-2 right-2 bg-black/30 hover:bg-black/50 text-white rounded-full h-8 w-8">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm">{item.size}</p>
                <div className="flex items-baseline gap-2">
                  <p className="font-bold text-base">{item.price}</p>
                  {item.oldPrice && <p className="text-sm text-muted-foreground line-through">{item.oldPrice}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
