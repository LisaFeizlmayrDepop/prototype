
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, LayoutGrid, ShoppingBag, Tag, Bell, Cog } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

type NotificationGroup = 'Today' | 'Last 7 days';

type NotificationType = 'sold' | 'liked' | 'featured' | 'promo' | 'followed' | 'dispute';

interface Notification {
    id: number;
    group: NotificationGroup;
    type: NotificationType;
    user?: { name: string; avatar: string; avatarHint: string };
    itemImage?: { src: string; hint: string };
    mainText: string;
    subText?: string;
    time: string;
    cta?: { text: string; variant: 'default' | 'outline' };
}

const notificationsData: Notification[] = [
    {
        id: 1,
        group: 'Today',
        type: 'sold',
        itemImage: { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop', hint: 'black sneaker' },
        mainText: 'Congrats! You just sold your item to buyer',
        time: '1 min ago',
        cta: { text: 'Ship it', variant: 'default' }
    },
    {
        id: 2,
        group: 'Today',
        type: 'liked',
        itemImage: { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop', hint: 'black sneaker' },
        mainText: 'babyguava and 4 others liked your item',
        time: '10 mins ago',
    },
    {
        id: 3,
        group: 'Today',
        type: 'featured',
        itemImage: { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop', hint: 'black sneaker' },
        mainText: '👀 All eyes on you',
        subText: 'Your item has been featured on the Depop homepage!',
        time: '12 mins ago',
    },
    {
        id: 4,
        group: 'Today',
        type: 'promo',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/FF2400/FFFFFF.png?text=d', avatarHint: 'Depop logo' },
        mainText: 'Clear out your closet with no selling fees on Depop.',
        time: '',
        cta: { text: 'List now', variant: 'outline' }
    },
    {
        id: 5,
        group: 'Last 7 days',
        type: 'followed',
        user: { name: '7summits', avatar: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=40&h=40&fit=crop', avatarHint: 'man with glasses' },
        mainText: '7summits started following you',
        time: '2 days ago',
        cta: { text: 'Follow', variant: 'outline' }
    },
    {
        id: 6,
        group: 'Last 7 days',
        type: 'liked',
        itemImage: { src: 'https://images.unsplash.com/photo-1593030103050-5422c343de05?w=100&h=100&fit=crop', hint: 'brown jacket' },
        mainText: '_benj_fisher and 3 others liked your item',
        time: '3 days ago',
    },
    {
        id: 7,
        group: 'Last 7 days',
        type: 'liked',
        itemImage: { src: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100&h=100&fit=crop', hint: 'patterned t-shirt' },
        mainText: 'gsou3 and 4 others liked your item',
        time: '4 days ago',
    },
    {
        id: 8,
        group: 'Last 7 days',
        type: 'followed',
        user: { name: 'f_clark_', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop', avatarHint: 'man profile' },
        mainText: 'f_clark_ started following you',
        time: '5 day ago',
        cta: { text: 'Follow', variant: 'outline' }
    },
    {
        id: 9,
        group: 'Last 7 days',
        type: 'dispute',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/FF2400/FFFFFF.png?text=d', avatarHint: 'Depop logo' },
        mainText: "There's been an update on your dispute.",
        time: '',
        cta: { text: 'View', variant: 'outline' }
    },
];

const NotificationItem = ({ notification }: { notification: Notification }) => {
    const renderImage = () => {
        if (notification.itemImage) {
            return (
                <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                    <Image src={notification.itemImage.src} alt={notification.itemImage.hint} data-ai-hint={notification.itemImage.hint} width={48} height={48} className="object-cover w-full h-full" />
                </div>
            )
        }
        if (notification.user?.avatar) {
             return (
                <Avatar className="h-12 w-12 flex-shrink-0">
                    <AvatarImage src={notification.user.avatar} data-ai-hint={notification.user.avatarHint}/>
                    <AvatarFallback>{notification.user.name.substring(0,1).toUpperCase()}</AvatarFallback>
                </Avatar>
            )
        }
        return <div className="w-12 h-12 flex-shrink-0"></div>;
    };

    const boldify = (text: string, toBold: string) => {
        if (!toBold || !text.includes(toBold)) return text;
        const parts = text.split(toBold);
        return <span>{parts[0]}<span className="font-bold">{toBold}</span>{parts[1]}</span>
    };

    const renderTextContent = () => {
        let text: React.ReactNode = notification.mainText;
        if (notification.type === 'sold') {
            text = boldify(notification.mainText, 'buyer');
        } else if (notification.type === 'liked' || notification.type === 'followed') {
            text = boldify(notification.mainText, notification.mainText.split(" ")[0]);
        }
        
        return (
            <>
                <p className="text-sm">{text}</p>
                {notification.subText && <p className="text-sm text-muted-foreground">{notification.subText}</p>}
                {notification.time && <p className="text-xs text-muted-foreground mt-0.5">{notification.time}</p>}
                {notification.type === 'sold' && notification.cta && (
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button size="sm" className="h-8 mt-2 px-6 bg-foreground text-background font-bold hover:bg-foreground/90">{notification.cta.text}</Button>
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
                )}
            </>
        )
    };

    return (
        <div className="flex items-start gap-4 py-3">
            {renderImage()}
            <div className="flex-grow">
                {renderTextContent()}
            </div>
            {notification.type !== 'sold' && notification.cta && (
                 <Button variant={notification.cta.variant} size="sm" className="h-8 self-center flex-shrink-0">{notification.cta.text}</Button>
            )}
        </div>
    )
};


const NotificationsContent = () => {
    const router = useRouter();
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = [
        { name: 'All', icon: LayoutGrid },
        { name: 'Buying', icon: ShoppingBag },
        { name: 'Selling', icon: Tag },
        { name: 'Alerts', icon: Bell },
    ];
    
    const todayItems = notificationsData.filter(n => n.group === 'Today');
    const last7DaysItems = notificationsData.filter(n => n.group === 'Last 7 days');

    return (
        <div className="bg-background animate-fade-in">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-4 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={() => router.push('/?tab=inbox')}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-xl font-bold">Notifications</h1>
            </header>
            
            <div className="px-4 py-3 border-b">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
                    {filters.map(filter => (
                        <Button
                            key={filter.name}
                            variant={activeFilter === filter.name ? 'default' : 'secondary'}
                            size="sm"
                            className="rounded-full h-8 px-3 gap-1.5 flex-shrink-0"
                            onClick={() => setActiveFilter(filter.name)}
                        >
                            <filter.icon className="w-4 h-4" />
                            {filter.name}
                        </Button>
                    ))}
                </div>
            </div>

            <main className="px-4">
                <section>
                    <h2 className="text-lg font-bold pt-4 pb-1">Today</h2>
                    <div className="border-b">
                        {todayItems.map((item) => <NotificationItem key={item.id} notification={item} />)}
                    </div>
                </section>
                <section>
                    <h2 className="text-lg font-bold pt-4 pb-1">Last 7 days</h2>
                    <div>
                        {last7DaysItems.map(item => <NotificationItem key={item.id} notification={item} />)}
                    </div>
                </section>
            </main>
        </div>
    )
}

export default function NotificationsPage() {
    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-4 scrollbar-hide">
                    <NotificationsContent />
                </div>
                <Link href="/simulation" className="absolute bottom-4 right-4 z-20">
                    <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg border animate-spin-slow">
                        <Cog className="h-6 w-6" />
                    </Button>
                </Link>
            </div>
        </div>
    );
}
