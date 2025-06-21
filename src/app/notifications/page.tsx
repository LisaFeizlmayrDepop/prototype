
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, Cog, DollarSign, Heart, Percent, ShoppingBag, Check } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import BottomNav from '@/components/bottom-nav';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

type NotificationType = 'sold' | 'followed' | 'liked' | 'discounted' | 'bagged' | 'new_drop' | 'fb_friend' | 'liked_with_image';

interface Notification {
    id: number;
    type: NotificationType;
    user: {
        name: string;
        avatar?: string;
        avatarHint?: string;
        verified?: boolean;
    };
    itemImage?: {
        src: string;
        hint: string;
    };
    text: React.ReactNode;
    time: string;
    cta?: {
        text: string;
    };
}

const notificationsData: Notification[] = [
    {
        id: 1,
        type: 'sold',
        user: { name: 'babyguava' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=100&h=100&fit=crop', hint: 'cream top' },
        text: <>Congrats! You sold an item to <b>babyguava</b>.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Ship it' }
    },
    {
        id: 2,
        type: 'sold',
        user: { name: 'babyguava' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=100&h=100&fit=crop', hint: 'cream top' },
        text: <>Congrats! You sold an item to <b>babyguava</b>.</>,
        time: '5 MINUTES AGO',
    },
    {
        id: 3,
        type: 'followed',
        user: { name: 'chinaza', avatar: 'https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=50&h=50&fit=crop', avatarHint: 'woman face', verified: true },
        text: <><b>chinaza</b> started following you.</>,
        time: '5 MINUTES AGO',
    },
    {
        id: 4,
        type: 'liked',
        user: { name: 'liviaevans' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=100&h=100&fit=crop', hint: 'cream top' },
        text: <><b>liviaevans</b> likes your item.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Send offer' }
    },
    {
        id: 5,
        type: 'liked_with_image',
        user: { name: 'jrodgers', avatar: 'https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=50&h=50&fit=crop', avatarHint: 'woman face' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=100&h=100&fit=crop', hint: 'cream top' },
        text: <><b>jrodgers</b> likes your item.</>,
        time: '5 MINUTES AGO',
    },
    {
        id: 6,
        type: 'discounted',
        user: { name: 'babyguava' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=100&h=100&fit=crop', hint: 'cream top' },
        text: <><b>babyguava</b> discounted an item you liked to <b>£30</b></>,
        time: '5 MINUTES AGO',
        cta: { text: 'Buy now' }
    },
    {
        id: 7,
        type: 'bagged',
        user: { name: 'Someone' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=100&h=100&fit=crop', hint: 'cream top' },
        text: "Someone bagged your item but didn't check out",
        time: '5 MINUTES AGO',
        cta: { text: 'Send offer' }
    },
    {
        id: 8,
        type: 'new_drop',
        user: { name: '@username', avatar: 'https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=50&h=50&fit=crop', avatarHint: 'woman face' },
        text: <>New in from <b>@username</b>. Be the first to shop their new drop.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Shop' }
    },
    {
        id: 9,
        type: 'followed',
        user: { name: 'kortum', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=50&h=50&fit=crop', avatarHint: 'man in hat', verified: true },
        text: <><b>kortum</b> started following you.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Follow' }
    },
    {
        id: 10,
        type: 'fb_friend',
        user: { name: 'smanazo', avatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=50&h=50&fit=crop', avatarHint: 'man with glasses', verified: true },
        text: <>Your Facebook friend Sofia is now using Depop with the username <b>smanazo</b></>,
        time: '5 MINUTES AGO',
    }
];

const NotificationItem = ({ notification }: { notification: Notification }) => {
    const renderIconOrAvatar = () => {
        const imageSrc = notification.itemImage?.src || notification.user.avatar;
        const imageHint = notification.itemImage?.hint || notification.user.avatarHint || 'notification icon';
        const isItem = !!notification.itemImage;

        let overlayIcon: React.ReactNode = null;
        if (isItem) {
            const iconProps = { className: "w-3 h-3" };
            switch(notification.type) {
                case 'sold': overlayIcon = <DollarSign {...iconProps} />; break;
                case 'liked': overlayIcon = <Heart {...iconProps} className="text-red-500 fill-current" />; break;
                case 'discounted': overlayIcon = <Percent {...iconProps} />; break;
                case 'bagged': overlayIcon = <ShoppingBag {...iconProps} />; break;
            }
        }
        
        let verificationIcon: React.ReactNode = null;
        if (!isItem && notification.user.verified) {
            verificationIcon = (
                <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full flex items-center justify-center border-2 border-background">
                    <Check className="w-2 h-2 text-white" />
                </div>
            );
        }

        return (
            <div className="relative w-12 h-12 flex-shrink-0">
                {imageSrc ? (
                    isItem ? (
                        <Image src={imageSrc} alt={imageHint} data-ai-hint={imageHint} width={48} height={48} className="rounded-md object-cover w-full h-full" />
                    ) : (
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={imageSrc} data-ai-hint={imageHint} />
                            <AvatarFallback>{notification.user.name.substring(0,1).toUpperCase()}</AvatarFallback>
                        </Avatar>
                    )
                ) : <div className="w-12 h-12 bg-muted rounded-md" />}
                {overlayIcon && (
                    <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5 shadow-md flex items-center justify-center">
                        {overlayIcon}
                    </div>
                )}
                {verificationIcon}
            </div>
        );
    }

    const renderAction = () => {
        if (notification.type === 'liked_with_image' && notification.itemImage) {
            return (
                <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 bg-muted relative">
                    <Image src={notification.itemImage.src} alt={notification.itemImage.hint} data-ai-hint={notification.itemImage.hint} width={48} height={48} className="object-cover w-full h-full" />
                    <div className="absolute top-1 right-1 bg-white/80 rounded-full p-0.5">
                       <Heart className="w-3 h-3 text-red-500 fill-red-500"/>
                    </div>
                </div>
            )
        }
        if (notification.cta) {
            const button = <Button size="sm" className="h-8 px-4 font-semibold bg-foreground text-background hover:bg-foreground/90 rounded-md">{notification.cta.text}</Button>;
            if (notification.cta.text === 'Ship it') {
                return (
                    <Dialog>
                        <DialogTrigger asChild>{button}</DialogTrigger>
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
                );
            }
            return button;
        }
        return <div className="w-12"></div>; // Keep alignment
    }

    return (
        <div className="flex items-center gap-3 py-3 px-4 border-b">
            {renderIconOrAvatar()}
            <div className="flex-grow min-w-0">
                <p className="text-sm text-foreground">{notification.text}</p>
                <p className="text-xs text-muted-foreground uppercase mt-0.5">{notification.time}</p>
            </div>
            <div className="flex-shrink-0">
                {renderAction()}
            </div>
        </div>
    );
};


export default function NotificationsPage() {
    const router = useRouter();
    const handleTabChange = (tabId: Tab) => {
        router.push(`/?tab=${tabId}`);
    };

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative animate-fade-in">
                <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                    <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={() => router.push('/?tab=inbox')}>
                        <ChevronLeft className="w-6 h-6" />
                    </Button>
                    <h1 className="text-lg font-bold">Notifications</h1>
                </header>
                
                <div className="flex-grow overflow-y-auto pb-20 scrollbar-hide">
                    {notificationsData.map((item) => <NotificationItem key={item.id} notification={item} />)}
                </div>

                <BottomNav activeTab="inbox" setActiveTab={handleTabChange} />

                <Link href="/simulation" className="absolute bottom-24 right-4 z-20">
                    <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg border animate-spin-slow">
                        <Cog className="h-6 w-6" />
                    </Button>
                </Link>
            </div>
        </div>
    );
}
