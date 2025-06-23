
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
    src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop',
    hint: 't-shirt smiling',
    size: 'M',
    price: '$20',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    hint: 'white t-shirt',
    size: 'L',
    price: '$75',
    oldPrice: '$100',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop',
    hint: 'blue jeans',
    price: '$40',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
    hint: 'red sneaker',
    size: '10',
    price: '$90',
  },
   {
    id: 5,
    src: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&h=500&fit=crop",
    hint: "plain t-shirt",
    price: '$15',
    size: 'S',
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1619603364937-8d7af41ef206?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxOXx8Y29hdHxlbnwwfHx8fDE3NTA3MDg5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    hint: "beige coat",
    price: '$120',
    size: 'M',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1575517111478-7f6afd0973db?w=500&h=500&fit=crop',
    hint: 'leather jacket',
    price: '$150',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxoYXR8ZW58MHx8fHwxNzUwNzA5MTgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    hint: 'hat',
    price: '$30',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop',
    hint: 'patterned t-shirt',
    size: 'M',
    price: '$25',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop',
    hint: 'leather boots',
    size: '9',
    price: '$180',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&h=500&fit=crop',
    hint: 'grey tracksuit',
    size: 'L',
    price: '$80',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1551489186-cf8726f514f8?w=500&h=500&fit=crop',
    hint: 'colorful sneakers',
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
        <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-bold text-lg">Things to do</h2>
            </div>
            <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide -mx-4 px-4">
                {tasks.map(task => (
                    <Link key={task.id} href={task.href || '#'} className="block w-44 flex-shrink-0">
                        <Card className="h-full hover:bg-accent/80 shadow-none border rounded-xl">
                            <CardContent className="p-3">
                                <div className="bg-primary/10 text-primary rounded-lg p-2 w-fit mb-3">
                                    <task.icon className="w-5 h-5" />
                                </div>
                                <p className="font-bold text-sm leading-tight">{task.title}</p>
                                <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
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
