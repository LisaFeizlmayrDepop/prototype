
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
  Settings,
  Wallet,
  X,
  ChevronRight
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
        <Button variant="link" className="text-sm p-0 h-auto text-blue-600" asChild>
          <Link href={actionHref} target={actionHref.startsWith('http') ? '_blank' : undefined} rel={actionHref.startsWith('http') ? 'noopener noreferrer' : undefined}>{actionText}</Link>
        </Button>
      ) : (
        <Button variant="link" className="text-sm p-0 h-auto text-blue-600">{actionText}</Button>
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
            item: { name: 'Branded T-shirt', reason: 'Item not as described', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop', imageHint: 'patterned t-shirt' },
        },
        {
            id: 2,
            respondBy: 'Respond in 1 day 4 hrs',
            item: { name: 'Vintage Jeans', reason: 'Not received', image: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=500&h=500&fit=crop', imageHint: 'denim jeans' },
        },
        {
            id: 3,
            respondBy: 'Respond in 2 days',
            item: { name: 'Nike Sneakers', reason: 'Item not as described', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop', imageHint: 'red sneaker' },
        },
        {
            id: 4,
            respondBy: 'Respond in 3 days',
            item: { name: 'Summer Dress', reason: 'Damaged in transit', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=500&fit=crop', imageHint: 'summer dress' },
        },
        {
            id: 5,
            respondBy: 'Respond in 4 days',
            item: { name: 'Leather Boots', reason: 'Not received', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop', imageHint: 'leather boots' },
        },
    ];

    const offers = [
      {
        id: 13,
        user: { name: '5evak' },
        item: { description: 'Vintage T-Shirt', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop', imageHint: 'plain t-shirt' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 21 hours'
      },
      {
        id: 14,
        user: { name: 'payne_ella136' },
        item: { description: 'Red Sneakers', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop', imageHint: 'red sneaker' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 21 hours'
      },
      {
        id: 15,
        user: { name: 'usretro' },
        item: { description: 'Vintage Denim Jeans', image: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=500&h=500&fit=crop', imageHint: 'denim jeans' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 14 hours'
      },
      {
        id: 16,
        user: { name: 'thriftgod' },
        item: { description: 'Patterned T-Shirt', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop', imageHint: 'patterned t-shirt' },
        offerPrice: '$55.00',
        expiresIn: 'Expires in 10 hours'
      },
      {
        id: 17,
        user: { name: 'stylequeen' },
        item: { description: 'Brown Jacket', image: 'https://images.unsplash.com/photo-1593030103050-5422c343de05?w=500&h=500&fit=crop', imageHint: 'brown jacket' },
        offerPrice: '$95.00',
        expiresIn: 'Expires in 18 hours'
      },
    ];

    const shipping = [
        {
            id: 1,
            shipBy: 'Ship in 3 days',
            item: { name: 'Branded T-shirt', details: '$10 • L', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop', imageHint: 'patterned t-shirt' },
        },
        {
            id: 2,
            shipBy: 'Ship in 1 day',
            item: { name: 'Nike Sneakers', details: '$85 • 9.5', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop', imageHint: 'red sneaker' },
        },
        {
            id: 3,
            shipBy: 'Ship in 2 days',
            item: { name: 'Vintage Denim Jacket', details: '$45 • M', image: 'https://images.unsplash.com/photo-1584735174965-48c48d7edfde?w=500&h=500&fit=crop', imageHint: 'denim jacket' },
        },
        {
            id: 4,
            shipBy: 'Ship in 4 days',
            item: { name: 'Summer Dress', details: '$30 • S', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=500&fit=crop', imageHint: 'summer dress' },
        },
         {
            id: 5,
            shipBy: 'Ship in 1 day',
            item: { name: 'Leather Boots', details: '$120 • 8', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop', imageHint: 'leather boots' },
        },
    ];

    const likes = [
        { src: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop", hint: "black t-shirt" },
        { src: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&h=500&fit=crop", hint: "colorful sneakers" },
        { src: "https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=500&h=500&fit=crop", hint: "denim jeans" },
        { src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop", hint: "plain t-shirt" },
    ];
    const boards = [
        { src: "https://images.unsplash.com/photo-1520012802991-758b68c2d28b?w=500&h=500&fit=crop", hint: "leather jacket" },
        { src: "https://images.unsplash.com/photo-1595531402034-e41b2c45e7ca?w=500&h=500&fit=crop", hint: "white dress" },
        { src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", hint: "red sneaker" },
        { src: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop", hint: "patterned t-shirt" },
    ];
  
  return (
    <div className="animate-fade-in bg-background pb-24">
       <header className="px-4 flex justify-between items-center h-[45px] bg-white">
        <h1 className="text-2xl font-bold font-headline">My Depop</h1>
        <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
            <Link href="/settings">
                <Settings className="w-6 h-6" />
            </Link>
        </Button>
      </header>

      <div className="px-4 pt-4 pb-6 space-y-4">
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
               </HorizontalScroller>
            </Section>
        )}

        <Section title="Your stats" actionText="View all" actionHref="#">
          <div className="px-4">
            <Card className="overflow-hidden shadow-sm border rounded-lg">
                <CardContent className="p-3 flex items-center justify-between cursor-pointer hover:bg-accent">
                    <div className="flex items-center gap-4">
                        <div>
                            <p className="font-bold text-base">$348 <span className="text-sm font-normal text-muted-foreground">earned</span></p>
                            <p className="text-xs text-muted-foreground">Last 30 days</p>
                        </div>
                        <div className="w-px h-10 bg-border"></div>
                        <div>
                            <p className="font-bold text-base">$36.6k <span className="text-sm font-normal text-muted-foreground">potential revenue</span></p>
                            <p className="text-xs text-muted-foreground">From 1527 active listings</p>
                        </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </CardContent>
            </Card>
          </div>
        </Section>

        <Section title="Likes & Boards">
            <div className="grid grid-cols-2 gap-4 px-4">
                <Card>
                    <CardContent className="p-3">
                        <p className="font-bold mb-2">All likes</p>
                        <div className="grid grid-cols-2 gap-2">
                           {likes.slice(0,4).map((like, i) => (
                                <div key={i} className="w-full aspect-square bg-muted rounded-md flex items-center justify-center overflow-hidden">
                                    <Image src={like.src} alt={like.hint} data-ai-hint={like.hint} width={100} height={100} className="object-cover w-full h-full" />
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
                                <div key={i} className="w-full aspect-square bg-muted rounded-md flex items-center justify-center overflow-hidden">
                                    <Image src={board.src} alt={board.hint} data-ai-hint={board.hint} width={100} height={100} className="object-cover w-full h-full" />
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

    

    
