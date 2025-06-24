
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, DollarSign, Heart, Percent, ShoppingBag, Check } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import BottomNav from '@/components/bottom-nav';
import { useSimulation } from '@/contexts/simulation-context';
import { cn } from '@/lib/utils';
import FloatingActionButtons from '@/components/floating-action-buttons';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile' | 'testing';

type NotificationType = 'sold' | 'followed' | 'liked' | 'discounted' | 'bagged' | 'offer_sent';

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
    unread?: boolean;
}

const notificationsData: Notification[] = [
    {
        id: 1,
        type: 'sold',
        user: { name: 'babyguava' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop', hint: 'black t-shirt' },
        text: <>Congrats! You sold an item to <b>babyguava</b>.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
    },
    {
        id: 50,
        type: 'sold',
        user: { name: 'sneakerfan' },
        itemImage: { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop', hint: 'red sneaker' },
        text: <>Congrats! You sold an item to <b>sneakerfan</b>.</>,
        time: '10 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
    },
    {
        id: 51,
        type: 'sold',
        user: { name: 'vintagevibes' },
        itemImage: { src: 'https://images.unsplash.com/photo-1584735174965-48c48d7edfde?w=500&h=500&fit=crop', hint: 'denim jacket' },
        text: <>Congrats! You sold an item to <b>vintagevibes</b>.</>,
        time: '12 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
    },
    {
        id: 52,
        type: 'sold',
        user: { name: 'dresslover' },
        itemImage: { src: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=500&fit=crop', hint: 'summer dress' },
        text: <>Congrats! You sold an item to <b>dresslover</b>.</>,
        time: '15 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
    },
    {
        id: 53,
        type: 'sold',
        user: { name: 'bootcollector' },
        itemImage: { src: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop', hint: 'leather boots' },
        text: <>Congrats! You sold an item to <b>bootcollector</b>.</>,
        time: '20 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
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
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop', hint: 'black t-shirt' },
        text: <><b>liviaevans</b> likes your item.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 17,
        type: 'liked',
        user: { name: 'retro_chic', avatar: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=50&h=50&fit=crop', avatarHint: 'woman in blazer' },
        itemImage: { src: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&h=500&fit=crop', hint: 'colorful sneakers' },
        text: <><b>retro_chic</b> likes your item.</>,
        time: '6 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 18,
        type: 'liked',
        user: { name: 'denim_dreams', avatar: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=40&h=40&fit=crop', avatarHint: 'man with tattoos' },
        itemImage: { src: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=500&h=500&fit=crop', hint: 'denim jeans' },
        text: <><b>denim_dreams</b> likes your item.</>,
        time: '7 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
     {
        id: 19,
        type: 'liked',
        user: { name: 'style_savvy', avatar: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=50&h=50&fit=crop', avatarHint: 'woman looking away' },
        itemImage: { src: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop', hint: 'blue jeans' },
        text: <><b>style_savvy</b> likes your item.</>,
        time: '8 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 20,
        type: 'liked',
        user: { name: 'vintage_finds', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=50&h=50&fit=crop', avatarHint: 'woman posing' },
        itemImage: { src: 'https://images.unsplash.com/photo-1520012802991-758b68c2d28b?w=500&h=500&fit=crop', hint: 'leather jacket' },
        text: <><b>vintage_finds</b> likes your item.</>,
        time: '9 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 64,
        type: 'liked',
        user: { name: 'modern_muse' },
        itemImage: { src: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop', hint: 'plaid skirt' },
        text: <><b>modern_muse</b> likes your item.</>,
        time: '10 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 65,
        type: 'liked',
        user: { name: 'archive_au' },
        itemImage: { src: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop', hint: 'yellow sneakers' },
        text: <><b>archive_au</b> likes your item.</>,
        time: '11 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 66,
        type: 'liked',
        user: { name: 'threads_n_trends' },
        itemImage: { src: 'https://images.unsplash.com/photo-1588117367389-92144391c4a3?w=500&h=500&fit=crop', hint: 'checkered shirt' },
        text: <><b>threads_n_trends</b> likes your item.</>,
        time: '12 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 67,
        type: 'liked',
        user: { name: 'cozy_corner' },
        itemImage: { src: 'https://images.unsplash.com/photo-1574945901103-3485a535b719?w=500&h=500&fit=crop', hint: 'knitted sweater' },
        text: <><b>cozy_corner</b> likes your item.</>,
        time: '13 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 68,
        type: 'liked',
        user: { name: 'sunny_styles' },
        itemImage: { src: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=500&h=500&fit=crop', hint: 'leather handbag' },
        text: <><b>sunny_styles</b> likes your item.</>,
        time: '14 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 69,
        type: 'liked',
        user: { name: 'thrift_threads' },
        itemImage: { src: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&h=500&fit=crop', hint: 'woman t-shirt' },
        text: <><b>thrift_threads</b> likes your item.</>,
        time: '15 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 70,
        type: 'liked',
        user: { name: 'grailed_gemz' },
        itemImage: { src: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&h=500&fit=crop', hint: 'orange sneakers' },
        text: <><b>grailed_gemz</b> likes your item.</>,
        time: '16 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 71,
        type: 'liked',
        user: { name: 'vintage_vogue' },
        itemImage: { src: 'https://images.unsplash.com/photo-1560256849-389b2a57567b?w=500&h=500&fit=crop', hint: 'bomber jacket' },
        text: <><b>vintage_vogue</b> likes your item.</>,
        time: '17 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 72,
        type: 'liked',
        user: { name: '90s_nostalgia' },
        itemImage: { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=500&fit=crop', hint: 'fashionable woman' },
        text: <><b>90s_nostalgia</b> likes your item.</>,
        time: '18 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 73,
        type: 'liked',
        user: { name: 'style_hunter' },
        itemImage: { src: 'https://images.unsplash.com/photo-1581655353564-df123a5fa2d0?w=500&h=500&fit=crop', hint: 'leather shoes' },
        text: <><b>style_hunter</b> likes your item.</>,
        time: '19 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 74,
        type: 'liked',
        user: { name: 'streetwear_staples' },
        itemImage: { src: 'https://images.unsplash.com/photo-1541089404513-5096a6a0d42a?w=500&h=500&fit=crop', hint: 'winter coat' },
        text: <><b>streetwear_staples</b> likes your item.</>,
        time: '20 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 75,
        type: 'liked',
        user: { name: 'designer_deals' },
        itemImage: { src: 'https://images.unsplash.com/photo-1554967533-b1567a978a48?w=500&h=500&fit=crop', hint: 'nature t-shirt' },
        text: <><b>designer_deals</b> likes your item.</>,
        time: '21 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 76,
        type: 'liked',
        user: { name: 'hat_hoarder' },
        itemImage: { src: 'https://images.unsplash.com/photo-1533055640235-3f38933453b6?w=500&h=500&fit=crop', hint: 'fedora hat' },
        text: <><b>hat_hoarder</b> likes your item.</>,
        time: '22 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 77,
        type: 'liked',
        user: { name: 'denim_days' },
        itemImage: { src: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=500&h=500&fit=crop', hint: 'denim shorts' },
        text: <><b>denim_days</b> likes your item.</>,
        time: '23 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 78,
        type: 'liked',
        user: { name: 'blouse_babe' },
        itemImage: { src: 'https://images.unsplash.com/photo-1594904351111-a072f877249a?w=500&h=500&fit=crop', hint: 'flowy blouse' },
        text: <><b>blouse_babe</b> likes your item.</>,
        time: '24 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 79,
        type: 'liked',
        user: { name: 'boot_barn' },
        itemImage: { src: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop', hint: 'ankle boots' },
        text: <><b>boot_barn</b> likes your item.</>,
        time: '25 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 80,
        type: 'liked',
        user: { name: 'hoodie_heaven' },
        itemImage: { src: 'https://images.unsplash.com/photo-1579566346927-26d3d3f8c74d?w=500&h=500&fit=crop', hint: 'hoodie' },
        text: <><b>hoodie_heaven</b> likes your item.</>,
        time: '26 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 81,
        type: 'liked',
        user: { name: 'plaid_princess' },
        itemImage: { src: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop', hint: 'plaid skirt' },
        text: <><b>plaid_princess</b> likes your item.</>,
        time: '27 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 82,
        type: 'liked',
        user: { name: 'sneaker_supreme' },
        itemImage: { src: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop', hint: 'yellow sneakers' },
        text: <><b>sneaker_supreme</b> likes your item.</>,
        time: '28 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 83,
        type: 'liked',
        user: { name: 'shirt_shack' },
        itemImage: { src: 'https://images.unsplash.com/photo-1588117367389-92144391c4a3?w=500&h=500&fit=crop', hint: 'checkered shirt' },
        text: <><b>shirt_shack</b> likes your item.</>,
        time: '29 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 5,
        type: 'offer_sent',
        user: { name: 'jrodgers', avatar: 'https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=50&h=50&fit=crop', avatarHint: 'woman face' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop', hint: 'black t-shirt' },
        text: <><b>jrodgers</b> liked your item. Offer sent.</>,
        time: '5 MINUTES AGO',
    },
    {
        id: 10,
        type: 'offer_sent',
        user: { name: 'style_savvy', avatar: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=50&h=50&fit=crop', avatarHint: 'woman looking away' },
        itemImage: { src: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop', hint: 'blue jeans' },
        text: <><b>style_savvy</b> liked your item. Offer sent.</>,
        time: '15 MINUTES AGO',
    },
    {
        id: 11,
        type: 'offer_sent',
        user: { name: 'retro_gems', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop', avatarHint: 'woman portrait' },
        itemImage: { src: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop', hint: 'plain t-shirt' },
        text: <><b>retro_gems</b> liked your item. Offer sent.</>,
        time: '20 MINUTES AGO',
    },
    {
        id: 12,
        type: 'offer_sent',
        user: { name: 'denim_dude', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop', avatarHint: 'man profile' },
        itemImage: { src: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=500&h=500&fit=crop', hint: 'denim jeans' },
        text: <><b>denim_dude</b> liked your item. Offer sent.</>,
        time: '22 MINUTES AGO',
    },
    {
        id: 13,
        type: 'offer_sent',
        user: { name: 'molly_mae', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=50&h=50&fit=crop', avatarHint: 'woman model' },
        itemImage: { src: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&h=500&fit=crop', hint: 'white dress' },
        text: <><b>molly_mae</b> liked your item. Offer sent.</>,
        time: '30 MINUTES AGO',
    },
    {
        id: 14,
        type: 'offer_sent',
        user: { name: 'vintage_finds', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=50&h=50&fit=crop', avatarHint: 'woman posing' },
        itemImage: { src: 'https://images.unsplash.com/photo-1520012802991-758b68c2d28b?w=500&h=500&fit=crop', hint: 'leather jacket' },
        text: <><b>vintage_finds</b> liked your item. Offer sent.</>,
        time: '35 MINUTES AGO',
    },
    {
        id: 15,
        type: 'offer_sent',
        user: { name: '5evak', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop', avatarHint: 'man profile picture' },
        itemImage: { src: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop', hint: 'plain t-shirt' },
        text: <><b>5evak</b> liked your item. Offer sent.</>,
        time: '40 MINUTES AGO',
    },
    {
        id: 16,
        type: 'offer_sent',
        user: { name: 'payne_ella136', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop', avatarHint: 'woman smiling' },
        itemImage: { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop', hint: 'red sneaker' },
        text: <><b>payne_ella136</b> liked your item. Offer sent.</>,
        time: '45 MINUTES AGO',
    },
    {
        id: 6,
        type: 'discounted',
        user: { name: 'babyguava' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop', hint: 'black t-shirt' },
        text: <><b>babyguava</b> discounted an item you liked to <b>£30</b></>,
        time: '5 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 60,
        type: 'discounted',
        user: { name: 'retro_chic' },
        itemImage: { src: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&h=500&fit=crop', hint: 'colorful sneakers' },
        text: <><b>retro_chic</b> discounted an item you liked to <b>$55</b></>,
        time: '10 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 61,
        type: 'discounted',
        user: { name: 'denim_dreams' },
        itemImage: { src: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=500&h=500&fit=crop', hint: 'denim jeans' },
        text: <><b>denim_dreams</b> discounted an item you liked to <b>$40</b></>,
        time: '15 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 62,
        type: 'discounted',
        user: { name: 'style_savvy' },
        itemImage: { src: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop', hint: 'blue jeans' },
        text: <><b>style_savvy</b> discounted an item you liked to <b>$25</b></>,
        time: '20 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 63,
        type: 'discounted',
        user: { name: 'vintage_finds' },
        itemImage: { src: 'https://images.unsplash.com/photo-1520012802991-758b68c2d28b?w=500&h=500&fit=crop', hint: 'leather jacket' },
        text: <><b>vintage_finds</b> discounted an item you liked to <b>$65</b></>,
        time: '25 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 7,
        type: 'bagged',
        user: { name: 'Someone' },
        itemImage: { src: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop', hint: 'black t-shirt' },
        text: "Someone bagged your item but didn't check out",
        time: '5 MINUTES AGO',
        cta: { text: 'Send offer' }
    },
    {
        id: 9,
        type: 'followed',
        user: { name: 'kortum', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=50&h=50&fit=crop', avatarHint: 'man in hat', verified: true },
        text: <><b>kortum</b> started following you.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Follow' }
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
        if (notification.type === 'offer_sent' && notification.itemImage) {
            return (
                <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                    <Image src={notification.itemImage.src} alt={notification.itemImage.hint} data-ai-hint={notification.itemImage.hint} width={48} height={48} className="object-cover w-full h-full" />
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
        <div className={cn("flex items-center gap-3 py-3 px-4 border-b", notification.unread && "bg-accent")}>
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
    const { saleCount, likeCount } = useSimulation();
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const allSimulatedSales = notificationsData.filter(n => n.type === 'sold' && n.unread);
    const allSimulatedLikes = notificationsData.filter(n => n.type === 'liked' && n.unread);

    const displayedNotifications = notificationsData.filter(notification => {
        // Static notifications
        if (!notification.unread) {
            return true;
        }

        // Don't render simulated notifications on server
        if (!isMounted) {
            return false;
        }

        // Simulated notifications
        if (notification.type === 'sold') {
            const index = allSimulatedSales.findIndex(n => n.id === notification.id);
            return index < saleCount;
        }
        
        if (notification.type === 'liked') {
            const index = allSimulatedLikes.findIndex(n => n.id === notification.id);
            return index < likeCount;
        }

        // Hide any other unread notifications
        return false;
    });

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
                    {displayedNotifications.map((item) => <NotificationItem key={item.id} notification={item} />)}
                </div>

                <BottomNav activeTab="inbox" setActiveTab={handleTabChange} />

                <FloatingActionButtons />
            </div>
        </div>
    );
}

    
