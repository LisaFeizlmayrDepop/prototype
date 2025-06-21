
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowDown,
  ChevronRight,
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
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

const chartConfig = {
  sales: {
    label: "Sales",
    color: "hsl(var(--primary))",
  },
};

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
  <div className="flex overflow-x-auto gap-3 px-4 scrollbar-hide">
    {children}
  </div>
);

const ItemPlaceholder = () => (
    <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center">
        <Shirt className="w-8 h-8 text-muted-foreground" />
    </div>
)

export default function MyDepopTab() {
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
    ];

    const offers = [
      {
        id: 1,
        user: { name: '5evak' },
        item: { description: 'Vintage T-Shirt' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 21 hours'
      },
      {
        id: 2,
        user: { name: 'payne_ella136' },
        item: { description: 'Beige Trench Coat' },
        offerPrice: '$820.00',
        expiresIn: 'Expires in 21 hours'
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
    ];

    const salesChart = {
      total: '$4,382',
      change: '12.3',
      data: [
        { day: 'Mon', sales: 200 },
        { day: 'Tue', sales: 300 },
        { day: 'Wed', sales: 250 },
        { day: 'Thu', sales: 400 },
        { day: 'Fri', sales: 350 },
        { day: 'Sat', sales: 500 },
        { day: 'Sun', sales: 450 },
      ]
    };

    const likes = [{}, {}, {}, {}];
    const boards = [{}, {}, {}, {}];
  
  return (
    <div className="animate-fade-in bg-background pb-24">
       <header className="p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold font-headline">My Depop</h1>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/shop">
                    <ChevronRight className="w-6 h-6" />
                </Link>
            </Button>
        </div>
      </header>

      <div className="px-4 pb-6">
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
        <Section title={`Order issues to respond to (${issues.length})`} actionHref="/issues">
          <HorizontalScroller>
            {issues.map(issue => (
                <Card key={issue.id} className="w-64 flex-shrink-0">
                    <CardContent className="p-3 space-y-2">
                        <p className="text-destructive text-xs font-bold">{issue.respondBy}</p>
                        <div className="flex items-center gap-3">
                            <ItemPlaceholder />
                            <div>
                                <p className="font-bold text-sm">{issue.item.name}</p>
                                <p className="text-xs text-muted-foreground">{issue.item.reason}</p>
                            </div>
                        </div>
                        <Button asChild className="w-full bg-foreground text-background hover:bg-foreground/90">
                        <Link href="https://depophelp.zendesk.com/hc/en-gb/articles/4417835938577-Resolution-Centre-for-buyers" target="_blank" rel="noopener noreferrer">
                            Respond now
                        </Link>
                        </Button>
                    </CardContent>
                </Card>
            ))}
          </HorizontalScroller>
        </Section>

        <Section title={`Offers to review (${offers.length} offers)`} actionHref="/offers">
           <HorizontalScroller>
                {offers.map(offer => (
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
                                <Button variant="outline">Counter offer</Button>
                                <Button className="bg-foreground text-background hover:bg-foreground/90">Accept</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
           </HorizontalScroller>
        </Section>

        <Section title={`Orders to ship (${shipping.length} orders)`} actionHref="/shipping">
           <HorizontalScroller>
                {shipping.map(item => (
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
        
        <Section title="Stats">
            <div className="px-4">
                <Card>
                    <CardContent className="p-4">
                        <p className="text-sm font-semibold">Sales</p>
                        <div className="flex items-baseline gap-2">
                            <p className="text-2xl font-bold">{salesChart.total}</p>
                            <p className="text-sm text-muted-foreground flex items-center">
                                <ArrowDown className="w-4 h-4 text-destructive mr-1"/>
                                {salesChart.change}% vs the last 7 days
                            </p>
                        </div>
                         <div className="h-40 w-full mt-4">
                            <ChartContainer config={chartConfig} className="h-full w-full">
                                <LineChart data={salesChart.data} margin={{ top: 5, right: 10, left: -20, bottom: -10 }}>
                                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                                    <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 12 }} />
                                    <YAxis tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 12 }}/>
                                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                                    <Line dataKey="sales" type="monotone" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                                </LineChart>
                            </ChartContainer>
                        </div>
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
