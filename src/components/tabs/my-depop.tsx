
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
  DollarSign,
  LifeBuoy,
  Percent,
  ReceiptText,
  Settings,
  Tag,
  X,
  ChevronRight,
  Package,
  MapPin,
  Check,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSimulation } from "@/contexts/simulation-context";
import React from "react";
import { logButtonClick } from "@/lib/logger";

const CheckCircle = ({ className }: { className?: string }) => (
    <div className={`relative ${className}`}>
        <div className="w-full h-full rounded-full bg-[#3D37BD]"></div>
        <Check className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 text-white" />
    </div>
);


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

const WelcomeChecklist = () => (
    <div className="bg-violet-100 text-violet-900 dark:bg-violet-900/50 dark:text-violet-200 rounded-2xl flex overflow-hidden cursor-pointer hover:bg-violet-200/80 dark:hover:bg-violet-900/70 transition-colors">
        <div className="p-4 flex-1 space-y-3">
            <h3 className="font-bold text-lg text-violet-900 dark:text-violet-100">Welcome checklist</h3>
            <p className="text-sm">1/3 complete</p>
            <div className="flex gap-1.5 pt-1">
                <div className="h-1.5 flex-1 rounded-full bg-violet-700 dark:bg-violet-400"></div>
                <div className="h-1.5 flex-1 rounded-full bg-violet-300/50 dark:bg-violet-500/30"></div>
                <div className="h-1.5 flex-1 rounded-full bg-violet-300/50 dark:bg-violet-500/30"></div>
            </div>
            <p className="text-sm pt-1"><span className="font-bold">next:</span> tell us about you</p>
        </div>
        <div className="w-[120px] relative flex-shrink-0">
            <Image
                src="https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg"
                alt="Woman in stylish outfit"
                data-ai-hint="woman fashion"
                fill
                className="object-cover"
            />
        </div>
    </div>
)

export default function MyDepopTab() {
    const { saleCount, offerCount, disputeCount, purchaseCount, showWelcomeChecklist } = useSimulation();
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

    const handleViewShopClick = () => {
        logButtonClick('View shop', 'My Depop');
    };


    const issues = [
        {
            id: 1,
            respondBy: 'Respond in 8 hrs 32 min',
            item: { name: 'Branded T-shirt', reason: 'Item not as described', image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg', imageHint: 'patterned t-shirt' },
        },
        {
            id: 2,
            respondBy: 'Respond in 1 day 4 hrs',
            item: { name: 'Vintage Jeans', reason: 'Not received', image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', imageHint: 'denim jeans' },
        },
        {
            id: 3,
            respondBy: 'Respond in 2 days',
            item: { name: 'Nike Sneakers', reason: 'Item not as described', image: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg', imageHint: 'red sneaker' },
        },
        {
            id: 4,
            respondBy: 'Respond in 3 days',
            item: { name: 'Summer Dress', reason: 'Damaged in transit', image: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg', imageHint: 'summer dress' },
        },
        {
            id: 5,
            respondBy: 'Respond in 4 days',
            item: { name: 'Leather Boots', reason: 'Not received', image: 'https://media-photos.depop.com/b1/24152143/2494050065_05abde56c2994481a811361215d56fdf/P0.jpg', imageHint: 'leather boots' },
        },
    ];

    const offers = [
      {
        id: 13,
        user: { name: '5evak' },
        item: { description: 'Vintage T-Shirt', image: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg', imageHint: 'plain t-shirt' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 21 hours'
      },
      {
        id: 14,
        user: { name: 'payne_ella136' },
        item: { description: 'Red Sneakers', image: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg', imageHint: 'red sneaker' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 21 hours'
      },
      {
        id: 15,
        user: { name: 'usretro' },
        item: { description: 'Vintage Denim Jeans', image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', imageHint: 'denim jeans' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 14 hours'
      },
      {
        id: 16,
        user: { name: 'thriftgod' },
        item: { description: 'Patterned T-Shirt', image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg', imageHint: 'patterned t-shirt' },
        offerPrice: '$55.00',
        expiresIn: 'Expires in 10 hours'
      },
      {
        id: 17,
        user: { name: 'stylequeen' },
        item: { description: 'Brown Jacket', image: 'https://media-photos.depop.com/b1/24152143/2517960263_c42bd9a23d26425fba401f50ad3a9d9e/P0.jpg', imageHint: 'brown jacket' },
        offerPrice: '$95.00',
        expiresIn: 'Expires in 18 hours'
      },
    ];

    const shipping = [
        {
            id: 1,
            shipBy: 'Ship in 3 days',
            item: { name: 'Branded T-shirt', details: '$10 • L', image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg', imageHint: 'patterned t-shirt' },
        },
        {
            id: 2,
            shipBy: 'Ship in 1 day',
            item: { name: 'Nike Sneakers', details: '$85 • 9.5', image: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg', imageHint: 'red sneaker' },
        },
        {
            id: 3,
            shipBy: 'Ship in 2 days',
            item: { name: 'Vintage Denim Jacket', details: '$45 • M', image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', imageHint: 'denim jacket' },
        },
        {
            id: 4,
            shipBy: 'Ship in 4 days',
            item: { name: 'Summer Dress', details: '$30 • S', image: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg', imageHint: 'summer dress' },
        },
         {
            id: 5,
            shipBy: 'Ship in 1 day',
            item: { name: 'Leather Boots', details: '$120 • 8', image: 'https://media-photos.depop.com/b1/24152143/2494050065_05abde56c2994481a811361215d56fdf/P0.jpg', imageHint: 'leather boots' },
        },
    ];

    const purchasesData = [
        {
            id: 27,
            status: 'Awaiting shipping',
            eta: 'Arrives by 28 Jun',
            item: { name: 'Graphic T-shirt', image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg', imageHint: 'graphic t-shirt' },
            progress: 10,
        },
        {
            id: 28,
            status: 'Awaiting shipment',
            eta: 'Arrives by 29 Jun',
            item: { name: 'Colorful Sneakers', image: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg', imageHint: 'colorful sneakers' },
            progress: 10,
        },
        {
            id: 29,
            status: 'Delivered',
            eta: 'Delivered on 24 Jun',
            item: { name: 'Denim Shorts', image: 'https://media-photos.depop.com/b1/24488266/2751195471_5e55028ca57f49c48cf18a1ed9db97ee/P0.jpg', imageHint: 'denim shorts' },
            progress: 100,
        },
        {
            id: 30,
            status: 'In transit',
            eta: 'Arrives by 27 Jun',
            item: { name: 'Leather Handbag', image: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg', imageHint: 'leather handbag' },
            progress: 60,
        },
        {
            id: 31,
            status: 'Awaiting shipment',
            eta: 'Arrives by 30 Jun',
            item: { name: 'Grey Tracksuit', image: 'https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg', imageHint: 'grey tracksuit' },
            progress: 10,
        },
    ];

    const likes = [
        { src: "https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg", hint: "black t-shirt" },
        { src: "https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg", hint: "colorful sneakers" },
        { src: "https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg", hint: "denim jeans" },
        { src: "https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg", hint: "plain t-shirt" },
    ];
    const boards = [
        { src: "https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg", hint: "leather jacket" },
        { src: "https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg", hint: "white dress" },
        { src: "https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg", hint: "red sneaker" },
        { src: "https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg", hint: "patterned t-shirt" },
    ];
  
  return (
    <div className="animate-fade-in bg-background pb-24">
       <header className="px-4 flex justify-between items-center h-[45px] bg-white">
        <h1 className="text-lg font-bold font-headline">My Depop</h1>
        <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
            <Link href="/settings">
                <Settings className="w-6 h-6" />
            </Link>
        </Button>
      </header>

      <div className="px-4 pt-4 pb-6">
        <div className="bg-gradient-to-br from-violet-200 via-rose-200 to-amber-100 rounded-2xl p-6 flex flex-col items-center space-y-4">
            <Avatar className="h-28 w-28">
                <AvatarImage src="https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg" data-ai-hint="profile avatar" alt="ayla_vintage" />
                <AvatarFallback>AV</AvatarFallback>
            </Avatar>
            <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold">ayla_vintage</h1>
                <CheckCircle className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    <p className="text-sm">231 active listings</p>
                </div>
                <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <p className="text-sm">London, UK</p>
                </div>
            </div>
            <Button className="w-full max-w-sm font-bold bg-foreground text-background hover:bg-foreground/90 rounded-full h-12 text-base mt-2" asChild>
                <Link href="/shop" onClick={handleViewShopClick}>View shop</Link>
            </Button>
        </div>
      </div>

      {isMounted && showWelcomeChecklist && (
          <div className="px-4 pb-6">
              <WelcomeChecklist />
          </div>
      )}

      <div className="px-4 pb-6 space-y-3">
        <div className="grid grid-cols-4 gap-3">
            <Button variant="outline" className="flex-col h-20" asChild>
                <Link href="/sold">
                    <Tag className="w-6 h-6 mb-1"/> Sold
                </Link>
            </Button>
            <Button variant="outline" className="flex-col h-20" asChild>
              <Link href="/purchases">
                <ReceiptText className="w-6 h-6 mb-1"/> Bought
              </Link>
            </Button>
          <Button variant="outline" className="flex-col h-20" asChild>
            <Link href="/offers">
                <Percent className="w-6 h-6 mb-1"/> Offers
            </Link>
          </Button>
          <Button variant="outline" className="flex-col h-20" asChild>
            <Link href="/support">
              <LifeBuoy className="w-6 h-6 mb-1"/> Support
            </Link>
          </Button>
        </div>
        <Link href="/balance" className="block">
            <Card className="hover:bg-accent">
                <CardContent className="p-3 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <DollarSign className="w-6 h-6"/>
                        <span className="font-bold">Depop balance</span>
                    </div>
                    <span className="font-bold">$230.50</span>
                </CardContent>
            </Card>
        </Link>
      </div>
      
      <div className="space-y-8">
        {isMounted && purchaseCount > 0 && (
            <Section title={`Purchased (${purchaseCount} order${purchaseCount > 1 ? 's' : ''})`} actionHref="/purchases">
               <HorizontalScroller>
                    {purchasesData.slice(0, purchaseCount).map(purchase => (
                        <Card key={purchase.id} className="w-72 flex-shrink-0 rounded-2xl shadow-sm">
                            <CardContent className="p-3 space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-16 h-16 bg-muted rounded-md flex-shrink-0 overflow-hidden">
                                        <Image src={purchase.item.image} alt={purchase.item.name} data-ai-hint={purchase.item.imageHint} width={64} height={64} className="object-cover w-full h-full" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm">{purchase.item.name}</p>
                                        <p className="text-xs text-muted-foreground">Depop shipping</p>
                                    </div>
                                </div>
                                
                                <div className="pt-1">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="font-bold text-lg">{purchase.status}</p>
                                        <p className="text-sm text-muted-foreground">{purchase.eta}</p>
                                    </div>
                                    <div className="relative h-8 flex items-center">
                                        <div className="w-full h-1.5 bg-muted rounded-full" />
                                        <div className="absolute h-1.5 bg-primary rounded-full" style={{ width: `${purchase.progress}%` }} />
                                        
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-background border-2 border-muted rounded-full" />
                                        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-3 h-3 bg-background border-2 border-muted rounded-full" />

                                        <div
                                            className="absolute top-1/2 -translate-y-1/2 bg-white text-foreground rounded-full p-1.5 flex items-center justify-center h-9 w-9 shadow-lg border"
                                            style={{ left: `calc(${purchase.progress}% - 18px)` }}
                                        >
                                            <Package className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>

                                <Button asChild variant="outline" className="w-full font-bold rounded-full h-11">
                                  <Link href="https://www.evri.com/track-a-parcel" target="_blank" rel="noopener noreferrer">View tracking</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
               </HorizontalScroller>
            </Section>
        )}
          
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
                            <p className="font-bold text-base">$348 <span className="text-xs font-normal text-muted-foreground">earned</span></p>
                            <p className="text-xs text-muted-foreground">Last 30 days</p>
                        </div>
                        <div className="w-px h-10 bg-border"></div>
                        <div>
                            <p className="font-bold text-base">$36.6k <span className="text-xs font-normal text-muted-foreground">potential revenue</span></p>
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

    

    