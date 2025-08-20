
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
  Plus,
  Menu
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSimulation } from "@/contexts/simulation-context";
import React from "react";
import { logButtonClick } from "@/lib/logger";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ShopTab from "@/components/tabs/shop";

const CheckCircle = ({ className }: { className?: string }) => (
    <div className={`relative ${className}`}>
        <div className="w-full h-full rounded-full bg-[#3D37BD]"></div>
        <Check className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 text-white" />
    </div>
);


const Section = ({ title, actionText = "See all", actionHref, children }: { title: string, actionText?: string, actionHref?: string, children: React.ReactNode }) => (
  <div className="space-y-3">
    <div className="flex justify-between items-center px-4">
      <h2 className="font-bold text-base">{title}</h2>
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
            <h3 className="font-bold text-base text-violet-900 dark:text-violet-100">Welcome checklist</h3>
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
            item: { name: 'Branded T-shirt', details: '$10 • L', image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e4eba8c748eaa8355ac1f/P0.jpg', imageHint: 'patterned t-shirt' },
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
    <div className="animate-fade-in bg-background pb-24 font-body text-[12px] font-normal">
       <Tabs defaultValue="shop" className="w-full">
         <header className="px-4 flex justify-between items-center h-[45px] bg-white">
          <div className="w-1/3"></div>
          <div className="flex items-center gap-2 w-1/3 justify-center">
              <h1 className="text-[16px] font-bold">lisa_ef</h1>
              <CheckCircle className="w-4 h-4 flex-shrink-0"/>
          </div>
          <div className="w-1/3 flex justify-end items-center gap-2">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Plus className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
                  <Link href="/settings">
                      <Menu className="w-6 h-6" />
                  </Link>
              </Button>
          </div>
        </header>

        <TabsList className="grid w-full grid-cols-4 rounded-none border-b h-12 bg-transparent p-0">
          <TabsTrigger value="shop" className="text-[12px] rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-black data-[state=active]:text-black text-muted-foreground font-bold">Shop</TabsTrigger>
          <TabsTrigger value="sold" className="text-[12px] rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-black data-[state=active]:text-black text-muted-foreground font-bold">Sold</TabsTrigger>
          <TabsTrigger value="purchases" className="text-[12px] rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-black data-[state=active]:text-black text-muted-foreground font-bold">Purchases</TabsTrigger>
          <TabsTrigger value="likes" className="text-[12px] rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-black data-[state=active]:text-black text-muted-foreground font-bold">Likes</TabsTrigger>
        </TabsList>
        
        <TabsContent value="shop">
          <div className="p-4">
              <div className="flex items-center gap-4">
                  <div className="relative">
                      <Avatar className="h-16 w-16">
                          <AvatarImage src="https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg" data-ai-hint="profile avatar" alt="ayla_vintage" />
                          <AvatarFallback>AV</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1">
                         <CheckCircle className="w-5 h-5" />
                      </div>
                  </div>
                  <div className="flex-grow flex justify-around items-center text-center">
                      <div>
                          <p className="font-bold text-base">138</p>
                          <p className="text-[12px] font-normal text-muted-foreground">followers</p>
                      </div>
                      <div>
                          <p className="font-bold text-base">86</p>
                          <p className="text-[12px] font-normal text-muted-foreground">following</p>
                      </div>
                      <div>
                          <div className="flex items-center gap-1 justify-center">
                              <p className="font-bold text-base">4.89</p>
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M6 0L7.854 3.756L12 4.362L9 7.242L9.708 11.4L6 9.492L2.292 11.4L3 7.242L0 4.362L4.146 3.756L6 0Z" fill="currentColor"/>
                              </svg>
                          </div>
                          <p className="text-[12px] font-normal text-muted-foreground">20 reviews</p>
                      </div>
                  </div>
              </div>
              <div className="mt-4 mb-2 flex items-center gap-2 text-[12px] bg-muted px-3 py-1.5 rounded-full w-fit">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  <span className="font-normal">33 sold</span>
              </div>
          </div>
           <div className="px-4">
              <Card className="overflow-hidden shadow-none border rounded-lg">
                  <CardContent className="p-3 flex items-center justify-between cursor-pointer hover:bg-accent">
                     <div className="flex items-center gap-4">
                          <div>
                              <p className="font-bold text-xs">£0 <span className="text-xs font-normal text-muted-foreground">earned</span></p>
                              <p className="text-xs text-muted-foreground">Last 30 days</p>
                          </div>
                          <div className="w-px h-8 bg-border"></div>
                          <div>
                              <p className="font-bold text-xs">£21 <span className="text-xs font-normal text-muted-foreground">potential revenue</span></p>
                              <p className="text-xs text-muted-foreground">From 2 active listings</p>
                          </div>
                     </div>
                     <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </CardContent>
              </Card>
          </div>
          <ShopTab />
        </TabsContent>
        <TabsContent value="sold">
          <div className="text-center p-8">Sold items would go here.</div>
        </TabsContent>
        <TabsContent value="purchases">
          <div className="text-center p-8">Purchased items would go here.</div>
        </TabsContent>
        <TabsContent value="likes">
          <div className="text-center p-8">Liked items would go here.</div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
