
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Info,
  LifeBuoy,
  Percent,
  ReceiptText,
  Shirt,
  Wallet,
  X
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSimulation } from "@/contexts/simulation-context";
import React from "react";

const Section = ({ title, actionText = "See all", actionHref, children }: { title: string, actionText?: string, actionHref?: string, children: React.ReactNode }) => (
  <div className="space-y-3">
    <div className="flex justify-between items-center px-4">
      <h2 className="font-bold text-lg">{title}</h2>
      {actionHref ? (
        <Button variant="link" className="text-sm p-0 h-auto" asChild>
          <Link href={actionHref} target={actionHref.startsWith('http') ? '_blank' : undefined} rel={actionHref.startsWith('http') ? 'noopener noreferrer' : undefined}>{actionText}</Link>
        </Button>
      ) : (
        <Button variant="link" className="text-sm p-0 h-auto">{actionText}</Button>
      )}
    </div>
    {children}
  </div>
);

const HorizontalScroller = ({ children }: { children: React.ReactNode }) => (
  <div className="flex overflow-x-auto gap-4 px-4 scrollbar-hide">
    {children}
  </div>
);

const ItemPlaceholder = () => (
    <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center">
        <Shirt className="w-8 h-8 text-muted-foreground" />
    </div>
)

export default function MyDepopTab() {
    const { saleCount, offerCount, disputeCount } = useSimulation();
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


    const issues = [
        {
            id: 1,
            respondBy: 'Respond in 8 hrs 32 min',
            item: { name: 'Branded T-shirt', reason: 'Item not as described' },
        },
        {
            id: 2,
            respondBy: 'Respond in 1 day 4 hrs',
            item: { name: 'Vintage Jeans', reason: 'Not received' },
        },
        {
            id: 3,
            respondBy: 'Respond in 2 days',
            item: { name: 'Nike Sneakers', reason: 'Item not as described' },
        },
        {
            id: 4,
            respondBy: 'Respond in 3 days',
            item: { name: 'Summer Dress', reason: 'Damaged in transit' },
        },
        {
            id: 5,
            respondBy: 'Respond in 4 days',
            item: { name: 'Leather Boots', reason: 'Not received' },
        },
    ];

    const offers = [
      {
        id: 13,
        user: { name: '5evak' },
        item: { description: 'Vintage T-Shirt' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 21 hours'
      },
      {
        id: 14,
        user: { name: 'payne_ella136' },
        item: { description: 'Beige Trench Coat' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 21 hours'
      },
      {
        id: 15,
        user: { name: 'usretro' },
        item: { description: 'Vintage Denim Jeans' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 14 hours'
      },
      {
        id: 16,
        user: { name: 'thriftgod' },
        item: { description: 'Patterned T-Shirt' },
        offerPrice: '$55.00',
        expiresIn: 'Expires in 10 hours'
      },
      {
        id: 17,
        user: { name: 'stylequeen' },
        item: { description: 'Brown Jacket' },
        offerPrice: '$95.00',
        expiresIn: 'Expires in 18 hours'
      },
    ];

    const shipping = [
        {
            id: 1,
            shipBy: 'Ship in 3 days',
            item: { name: 'Branded T-shirt', details: '$10 • L' },
        },
        {
            id: 2,
            shipBy: 'Ship in 1 day',
            item: { name: 'Nike Sneakers', details: '$85 • 9.5' },
        },
        {
            id: 3,
            shipBy: 'Ship in 2 days',
            item: { name: 'Vintage Denim Jacket', details: '$45 • M' },
        },
        {
            id: 4,
            shipBy: 'Ship in 4 days',
            item: { name: 'Summer Dress', details: '$30 • S' },
        },
         {
            id: 5,
            shipBy: 'Ship in 1 day',
            item: { name: 'Leather Boots', details: '$120 • 8' },
        },
    ];

    const likes = [{}, {}, {}, {}];
    const boards = [{}, {}, {}, {}];
  
  return (
    <div className="animate-fade-in bg-background pb-24">
       <header className="p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold font-headline">My Depop</h1>
      </header>

      <div className="px-4 pb-6 space-y-4">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop" data-ai-hint="profile avatar" alt="ayla_vintage" />
            <AvatarFallback>AV</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold">ayla_vintage</h1>
            <p className="text-sm text-muted-foreground">200 active listings</p>
            <div className="mt-1">
                <span className="bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">Top seller</span>
            </div>
          </div>
        </div>
        <Button className="w-full font-bold bg-foreground text-background hover:bg-foreground/90" asChild>
          <Link href="/shop">View shop</Link>
        </Button>
      </div>

      <div className="px-4 pb-6 space-y-2">
        <div className="grid grid-cols-3 gap-2">
            <Button variant="outline" className="flex-col h-20" asChild>
                <Link href="/sold">
                    <ReceiptText className="w-6 h-6 mb-1"/> Sold
                </Link>
            </Button>
            <Button variant="outline" className="flex-col h-20" asChild>
              <Link href="/purchases">
                <Percent className="w-6 h-6 mb-1"/> Purchases
              </Link>
            </Button>
          <Button variant="outline" className="flex-col h-20" asChild>
            <Link href="/offers">
                <Info className="w-6 h-6 mb-1"/> Offers
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2">
           <Button variant="outline" className="flex-col h-20" asChild>
            <Link href="/balance">
              <Wallet className="w-6 h-6 mb-1"/> Balance
            </Link>
          </Button>
          <Button variant="outline" className="flex-col h-20" asChild>
            <Link href="/support">
              <LifeBuoy className="w-6 h-6 mb-1"/> Support
            </Link>
          </Button>
        </div>
      </div>
      
      <div className="space-y-8">
        {isMounted && offerCount > 0 && (
            <Section title={`Offers to review (${offerCount} offers)`} actionHref="/offers">
               <HorizontalScroller>
                    {offers.slice(0, offerCount).map(offer => (
                        <Card key={offer.id} className="w-64 flex-shrink-0">
                            <CardContent className="p-3 space-y-2">
                                <div className="flex justify-between items-start">
                                    <p className="text-destructive text-xs font-bold">{offer.expiresIn}</p>
                                    <X className="w-4 h-4 text-muted-foreground cursor-pointer"/>
                                </div>
                                <div className="flex items-center gap-3">
                                  <ItemPlaceholder />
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
                    ))}
               </HorizontalScroller>
            </Section>
        )}

        {isMounted && saleCount > 0 && (
            <Section title={`Orders to ship (${saleCount} orders)`} actionHref="/shipping">
               <HorizontalScroller>
                    {shipping.slice(0, saleCount).map(item => (
                        <Card key={item.id} className="w-64 flex-shrink-0">
                            <CardContent className="p-3 space-y-2">
                                <p className="text-destructive text-xs font-bold">{item.shipBy}</p>
                                <div className="flex items-center gap-3">
                                    <ItemPlaceholder />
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
                    ))}
               </HorizontalScroller>
            </Section>
        )}

        {isMounted && disputeCount > 0 && (
            <Section title={`Order issues (${disputeCount})`} actionHref="/issues">
               <HorizontalScroller>
                    {issues.slice(0, disputeCount).map(item => (
                        <Card key={item.id} className="w-64 flex-shrink-0">
                            <CardContent className="p-3 space-y-2">
                                <p className="text-destructive text-xs font-bold">{item.respondBy}</p>
                                <div className="flex items-center gap-3">
                                  <ItemPlaceholder />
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
               </HorizontalScroller>
            </Section>
        )}

        <Section title="Your stats" actionText="View all" actionHref="#">
          <div className="px-4">
            <Image
              src="https://placehold.co/600x300.png"
              alt="A line graph showing sales trends over the last 30 days."
              data-ai-hint="sales graph"
              width={600}
              height={300}
              className="w-full h-auto rounded-lg border"
            />
          </div>
        </Section>

        <Section title="Likes & Boards">
            <div className="grid grid-cols-2 gap-4 px-4">
                <Card>
                    <CardContent className="p-3">
                        <p className="font-bold mb-2">All likes</p>
                        <div className="grid grid-cols-2 gap-2">
                           {likes.slice(0,4).map((like, i) => (
                                <div key={i} className="w-full aspect-square bg-muted rounded-md flex items-center justify-center">
                                    <Shirt className="w-8 h-8 text-muted-foreground" />
                                </div>
                           ))}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-3">
                         <p className="font-bold mb-2">My boards</p>
                        <div className="grid grid-cols-2 gap-2">
                            {boards.slice(0,4).map((board, i) => (
                                <div key={i} className="w-full aspect-square bg-muted rounded-md flex items-center justify-center">
                                    <Shirt className="w-8 h-8 text-muted-foreground" />
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </Section>
      </div>
    </div>
  );
}
