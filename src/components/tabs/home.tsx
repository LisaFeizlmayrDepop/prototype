
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Heart, ShoppingBag, Tag, Copy, AlertTriangle, ChevronRight } from 'lucide-react';
import { useSimulation } from '@/contexts/simulation-context';

const suggestedItems = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop',
    hint: 'grey nike sweatshirt',
    size: 'XL',
    price: '$25',
    oldPrice: '$30',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1611751518159-458153a3b044?w=500&h=500&fit=crop',
    hint: 'philadelphia eagles jersey',
    size: 'L',
    price: '$40',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1596755094514-7e842b8e9d29?w=500&h=500&fit=crop',
    hint: 'blue denim shirt',
    price: '$18',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop',
    hint: 'funny vintage t-shirt',
    price: '$22',
  },
   {
    id: 5,
    src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    hint: "white t-shirt",
    price: '$15',
    size: 'M',
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=500&fit=crop",
    hint: "black hoodie",
    price: '$50',
    size: 'L',
  },
];


const TasksOverview = () => {
    const { saleCount, offerCount, disputeCount } = useSimulation();

    const tasks = [
        { 
            count: saleCount, 
            title: `${saleCount} item${saleCount > 1 ? 's' : ''} to ship`, 
            description: "Ship soon to get paid", 
            icon: Tag, 
            href: '/shipping',
            id: 'shipping'
        },
        { 
            count: offerCount, 
            title: `${offerCount} offer${offerCount > 1 ? 's' : ''} to review`, 
            description: "Respond before they expire", 
            icon: Copy, 
            href: '/offers',
            id: 'offers'
        },
        { 
            count: disputeCount, 
            title: `${disputeCount} order issue${disputeCount > 1 ? 's' : ''}`, 
            description: "Resolve to get paid", 
            icon: AlertTriangle, 
            href: '/issues',
            id: 'issues'
        }
    ].filter(task => task.count > 0);

    if (tasks.length === 0) {
        return null;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-bold text-lg">Things to do</h2>
            </div>
            <Card className="shadow-none rounded-lg border">
                <CardContent className="p-0">
                   <ul className="divide-y divide-border">
                        {tasks.map(task => (
                           <li key={task.id}>
                             <Link href={task.href} className="flex items-center gap-4 p-4 hover:bg-accent active:bg-neutral-100 transition-colors">
                               <task.icon className="w-5 h-5 text-muted-foreground" />
                               <div className="flex-grow">
                                 <p className="font-semibold text-sm">{task.title}</p>
                                 <p className="text-xs text-muted-foreground">{task.description}</p>
                               </div>
                               <ChevronRight className="w-5 h-5 text-muted-foreground" />
                             </Link>
                           </li>
                        ))}
                   </ul>
                </CardContent>
            </Card>
        </div>
    );
};


export default function HomeTab() {
  return (
    <div className="animate-fade-in bg-background">
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-3 border-b">
        <div className="flex items-center gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search for anything" className="pl-10 bg-muted border-none rounded-lg text-base h-10" />
          </div>
          <button className="focus:outline-none p-1">
            <Heart className="h-7 w-7 text-foreground" />
          </button>
          <div className="relative">
            <button className="focus:outline-none p-1">
              <ShoppingBag className="h-7 w-7 text-foreground" />
            </button>
            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-background">
              2
            </div>
          </div>
        </div>
      </header>
      
      <main className="p-4 space-y-6">
        <TasksOverview />

        <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-bold text-lg">Suggested for you</h2>
              <Button variant="link" className="text-sm p-0 h-auto">See all</Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {suggestedItems.map((item) => (
                <div key={item.id} className="group">
                  <div className="relative aspect-square w-full rounded-lg overflow-hidden">
                    <Image src={item.src} alt={item.hint} data-ai-hint={item.hint} fill className="object-cover" />
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8 bg-black/30 hover:bg-black/50 text-white rounded-full">
                       <Heart className="w-5 h-5" />
                    </Button>
                  </div>
                  <div className="mt-2">
                    {item.size && <p className="text-sm text-muted-foreground">{item.size}</p>}
                    <div className="flex items-center gap-2">
                       <p className="font-bold">{item.price}</p>
                       {item.oldPrice && <p className="text-sm text-muted-foreground line-through">{item.oldPrice}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </div>
      </main>
    </div>
  );
}
