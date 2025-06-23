
"use client";

import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Bell, Copy, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSimulation } from '@/contexts/simulation-context';
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const issues = [
    {
        id: 1,
        respondBy: 'Respond in 8 hrs 32 min',
        item: { name: 'Branded T-shirt', reason: 'Item not as described', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=64&h=64&fit=crop', imageHint: 'patterned t-shirt' },
    },
    {
        id: 2,
        respondBy: 'Respond in 1 day 4 hrs',
        item: { name: 'Vintage Jeans', reason: 'Not received', image: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=64&h=64&fit=crop', imageHint: 'denim jeans' },
    },
    {
        id: 3,
        respondBy: 'Respond in 2 days',
        item: { name: 'Nike Sneakers', reason: 'Item not as described', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=64&h=64&fit=crop', imageHint: 'red sneaker' },
    },
    {
        id: 4,
        respondBy: 'Respond in 3 days',
        item: { name: 'Summer Dress', reason: 'Damaged in transit', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=64&h=64&fit=crop', imageHint: 'summer dress' },
    },
    {
        id: 5,
        respondBy: 'Respond in 4 days',
        item: { name: 'Leather Boots', reason: 'Not received', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=64&h=64&fit=crop', imageHint: 'leather boots' },
    },
];

const offers = [
  {
    id: 13,
    user: { name: '5evak' },
    item: { description: 'Vintage T-Shirt', image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=64&h=64&fit=crop', imageHint: 'plain t-shirt' },
    offerPrice: '$820.00',
    expiresIn: 'Expires in 21 hours'
  },
  {
    id: 14,
    user: { name: 'payne_ella136' },
    item: { description: 'Beige Trench Coat', image: 'https://images.unsplash.com/photo-1591047139829-d916bb69a6c3?w=64&h=64&fit=crop', imageHint: 'beige coat' },
    offerPrice: '$820.00',
    expiresIn: 'Expires in 21 hours'
  },
  {
    id: 15,
    user: { name: 'usretro' },
    item: { description: 'Vintage Denim Jeans', image: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=64&h=64&fit=crop', imageHint: 'denim jeans' },
    offerPrice: '$820.00',
    expiresIn: 'Expires in 14 hours'
  },
  {
    id: 16,
    user: { name: 'thriftgod' },
    item: { description: 'Patterned T-Shirt', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=64&h=64&fit=crop', imageHint: 'patterned t-shirt' },
    offerPrice: '$55.00',
    expiresIn: 'Expires in 10 hours'
  },
  {
    id: 17,
    user: { name: 'stylequeen' },
    item: { description: 'Brown Jacket', image: 'https://images.unsplash.com/photo-1593030103050-5422c343de05?w=64&h=64&fit=crop', imageHint: 'brown jacket' },
    offerPrice: '$95.00',
    expiresIn: 'Expires in 18 hours'
  },
];

const shipping = [
    {
        id: 1,
        shipBy: 'Ship in 3 days',
        item: { name: 'Branded T-shirt', details: '$10 • L', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=64&h=64&fit=crop', imageHint: 'patterned t-shirt' },
    },
    {
        id: 2,
        shipBy: 'Ship in 1 day',
        item: { name: 'Nike Sneakers', details: '$85 • 9.5', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=64&h=64&fit=crop', imageHint: 'red sneaker' },
    },
    {
        id: 3,
        shipBy: 'Ship in 2 days',
        item: { name: 'Vintage Denim Jacket', details: '$45 • M', image: 'https://images.unsplash.com/photo-1584735174965-48c48d7edfde?w=64&h=64&fit=crop', imageHint: 'denim jacket' },
    },
    {
        id: 4,
        shipBy: 'Ship in 4 days',
        item: { name: 'Summer Dress', details: '$30 • S', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=64&h=64&fit=crop', imageHint: 'summer dress' },
    },
     {
        id: 5,
        shipBy: 'Ship in 1 day',
        item: { name: 'Leather Boots', details: '$120 • 8', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=64&h=64&fit=crop', imageHint: 'leather boots' },
    },
];

function parseTimeToAction(timeString: string): number {
  if (!timeString) return Infinity;
  let totalMinutes = 0;
  
  const daysMatch = timeString.match(/(\d+)\s+day/);
  if (daysMatch) totalMinutes += parseInt(daysMatch[1], 10) * 24 * 60;

  const hoursMatch = timeString.match(/(\d+)\s+h(?:ou)?r/);
  if (hoursMatch) totalMinutes += parseInt(hoursMatch[1], 10) * 60;
  
  const minMatch = timeString.match(/(\d+)\s+min/);
  if (minMatch) totalMinutes += parseInt(minMatch[1], 10);

  return totalMinutes > 0 ? totalMinutes : Infinity;
}


export default function TestingTab() {
  const router = useRouter();
  const { saleCount, offerCount, disputeCount, likeCount } = useSimulation();
  const [isMounted, setIsMounted] = React.useState(false);
  const [acceptedOffers, setAcceptedOffers] = React.useState<Set<number>>(new Set());

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  React.useEffect(() => {
    setAcceptedOffers(new Set());
  }, [offerCount]);

  const handleAcceptOffer = (offerId: number) => {
      setAcceptedOffers(prev => new Set(prev).add(offerId));
  };

  const hasUnreadNotifications = isMounted && (likeCount > 0 || saleCount > 0);

  const header = (
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-2 flex justify-between items-center border-b">
          <div className="w-20"></div> {/* Spacer */}
          <h1 className="text-xl font-bold text-center">Tasks</h1>
          <div className="flex items-center gap-0 w-20 justify-end">
              <Button variant="ghost" size="icon" className="relative h-9 w-9" onClick={() => router.push('/notifications')}>
                  <Bell className="w-6 h-6" />
                  {hasUnreadNotifications && (
                      <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-red-500 ring-1 ring-background"></div>
                  )}
              </Button>
          </div>
      </header>
  );

  const highPriorityTasks = isMounted ? issues.slice(0, disputeCount) : [];

  const otherTasksRaw = isMounted ? [
      ...offers.slice(0, offerCount).map(o => ({
          id: `offer-${o.id}`,
          type: 'offer',
          sortTime: parseTimeToAction(o.expiresIn),
          data: o
      })),
      ...shipping.slice(0, saleCount).map(s => ({
          id: `shipping-${s.id}`,
          type: 'shipping',
          sortTime: parseTimeToAction(s.shipBy),
          data: s
      }))
  ] : [];

  const otherTasks = otherTasksRaw.sort((a, b) => a.sortTime - b.sortTime);

  const noTasks = isMounted && highPriorityTasks.length === 0 && otherTasks.length === 0;

  return (
    <div className="animate-fade-in bg-background">
        {header}
        
        <main className="p-4 space-y-6">
            {highPriorityTasks.length > 0 && (
                <div>
                    <h2 className="text-lg font-bold mb-3">High Priority ({highPriorityTasks.length})</h2>
                    <div className="space-y-3">
                        {highPriorityTasks.map(item => (
                             <Card key={item.id} className="w-full flex-shrink-0">
                                <CardContent className="p-3 space-y-2">
                                    <p className="text-destructive text-xs font-bold">{item.respondBy}</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden">
                                            <Image src={item.item.image} alt={item.item.name} data-ai-hint={item.item.imageHint} width={64} height={64} className="object-cover w-full h-full" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm">{item.item.name}</p>
                                            <p className="text-xs text-muted-foreground">{item.item.reason}</p>
                                        </div>
                                    </div>
                                    <Button className="w-full bg-foreground text-background hover:bg-foreground/90" asChild>
                                        <Link href="/issues">Respond now</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
            
            {otherTasks.length > 0 && (
                 <div>
                    <h2 className="text-lg font-bold mb-3">To Do ({otherTasks.length})</h2>
                    <div className="space-y-3">
                        {otherTasks.map(task => {
                            if (task.type === 'offer') {
                                const offer = task.data;
                                return (
                                    <Card key={task.id} className="w-full flex-shrink-0">
                                        <CardContent className="p-3 space-y-2">
                                            <div className="flex justify-between items-start">
                                                <p className="text-destructive text-xs font-bold">{offer.expiresIn}</p>
                                                <X className="w-4 h-4 text-muted-foreground cursor-pointer"/>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden">
                                                    <Image src={offer.item.image} alt={offer.item.description} data-ai-hint={offer.item.imageHint} width={64} height={64} className="object-cover w-full h-full" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">{offer.item.description}</p>
                                                    <p className="text-xs text-muted-foreground">{offer.offerPrice} • {offer.user.name}</p>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <Button variant="outline" disabled={acceptedOffers.has(offer.id)}>Counter offer</Button>
                                                {acceptedOffers.has(offer.id) ? (
                                                    <Button disabled className="bg-green-600 text-white hover:bg-green-600/90">
                                                        Accepted
                                                    </Button>
                                                ) : (
                                                    <Button onClick={() => handleAcceptOffer(offer.id)} className="bg-foreground text-background hover:bg-foreground/90">Accept</Button>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                )
                            }
                            if (task.type === 'shipping') {
                                const item = task.data;
                                return (
                                    <Card key={task.id} className="w-full flex-shrink-0">
                                        <CardContent className="p-3 space-y-2">
                                            <p className="text-destructive text-xs font-bold">{item.shipBy}</p>
                                            <div className="flex items-center gap-3">
                                                <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden">
                                                    <Image src={item.item.image} alt={item.item.name} data-ai-hint={item.item.imageHint} width={64} height={64} className="object-cover w-full h-full" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">{item.item.name}</p>
                                                    <p className="text-xs text-muted-foreground">{item.item.details}</p>
                                                </div>
                                            </div>
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button className="w-full bg-foreground text-background hover:bg-foreground/90">View Shipping label</Button>
                                                </DialogTrigger>
                                                <DialogContent className="sm:max-w-[425px]">
                                                    <DialogHeader>
                                                        <DialogTitle>Shipping Label</DialogTitle>
                                                        <DialogDescription>
                                                            Scan this QR code at your shipping provider to print your label.
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <div className="flex justify-center p-4">
                                                        <Image
                                                            src="https://placehold.co/256x256.png"
                                                            width={256}
                                                            height={256}
                                                            alt="Shipping QR Code"
                                                            data-ai-hint="qr code"
                                                        />
                                                    </div>
                                                </DialogContent>
                                            </Dialog>
                                        </CardContent>
                                    </Card>
                                )
                            }
                            return null;
                        })}
                    </div>
                 </div>
            )}

            {noTasks && (
                <div className="text-center p-8 text-muted-foreground">
                    <p>No tasks to complete right now.</p>
                </div>
            )}
        </main>
    </div>
  );
}
