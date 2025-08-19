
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
    src: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
    hint: 'fashion item',
    size: 'M',
    price: '$20',
  },
  {
    id: 2,
    src: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
    hint: 'fashion item',
    size: 'L',
    price: '$75',
    oldPrice: '$100',
  },
  {
    id: 3,
    src: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg',
    hint: 'fashion item',
    price: '$40',
  },
  {
    id: 4,
    src: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg',
    hint: 'fashion item',
    size: '10',
    price: '$90',
  },
   {
    id: 5,
    src: "https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg",
    hint: "fashion item",
    price: '$15',
    size: 'S',
  },
  {
    id: 6,
    src: "https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg",
    hint: "fashion item",
    price: '$120',
    size: 'M',
  },
  {
    id: 7,
    src: 'https://media-photos.depop.com/b1/24152143/2494050065_05abde56c2994481a811361215d56fdf/P0.jpg',
    hint: 'fashion item',
    price: '$150',
  },
  {
    id: 8,
    src: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg',
    hint: 'fashion item',
    price: '$30',
  },
  {
    id: 9,
    src: 'https://media-photos.depop.com/b1/24152143/2517844097_309e3752e39a4ffda37c5ac7222542a9/P0.jpg',
    hint: 'fashion item',
    size: 'M',
    price: '$25',
  },
  {
    id: 10,
    src: 'https://media-photos.depop.com/b1/24152143/2333051779_62165bd3e6354363baeac7479edd55d7/P0.jpg',
    hint: 'fashion item',
    size: '9',
    price: '$180',
  },
  {
    id: 11,
    src: 'https://media-photos.depop.com/b1/24488266/2751195471_5e55028ca57f49c48cf18a1ed9db97ee/P0.jpg',
    hint: 'fashion item',
    size: 'L',
    price: '$80',
  },
  {
    id: 12,
    src: 'https://media-photos.depop.com/r1/24152143/2433415968_9a75e370671e4428b6d15ba8f1b0c49f/P0.jpg',
    hint: 'fashion item',
    size: '11',
    price: '$110',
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
        <div style={{color: '#43484D'}}>
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-bold text-[12px]">Things to do</h2>
            </div>
            <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide -mx-4 px-4">
                {tasks.map(task => (
                    <Link key={task.id} href={task.href || '#'} className="block w-44 flex-shrink-0">
                        <Card className="h-full hover:bg-accent/80 shadow-none border rounded-xl">
                            <CardContent className="p-3">
                                <div className="bg-primary/10 text-primary rounded-lg p-2 w-fit mb-3">
                                    <task.icon className="w-5 h-5" />
                                </div>
                                <p className="font-bold text-[12px] leading-tight">{task.title}</p>
                                <p className="text-[12px] text-muted-foreground mt-1">{task.description}</p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
};


export default function HomeTab() {
  return (
    <div className="animate-fade-in bg-background" style={{color: '#43484D'}}>
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-3 border-b">
        <div className="flex items-center gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search for everything" className="pl-10 bg-muted border-none rounded-lg h-10" />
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
              <h2 className="font-bold text-[12px]">Suggested for you</h2>
              <Button variant="link" className="text-[12px] p-0 h-auto text-blue-600">See all</Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {suggestedItems.map((item) => (
                <div key={item.id} className="group">
                  <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden">
                    <Image src={item.src} alt={item.hint} data-ai-hint={item.hint} fill className="object-cover" />
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8 bg-black/30 hover:bg-black/50 text-white rounded-full">
                       <Heart className="w-5 h-5" />
                    </Button>
                  </div>
                  <div className="mt-2">
                    {item.size && <p className="text-[12px] text-muted-foreground">{item.size}</p>}
                    <div className="flex items-center gap-2">
                       <p className="font-bold text-[12px]">{item.price}</p>
                       {item.oldPrice && <p className="text-[12px] text-muted-foreground line-through">{item.oldPrice}</p>}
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
