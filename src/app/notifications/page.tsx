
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
        user: { name: 'babyguava', avatar: 'https://media-photos.depop.com/b1/447954665/2538606260_e6fe48ec256d4e3b8b14e49ea3fb71cd/U1.jpg', avatarHint: 'woman portrait' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg', hint: 'black t-shirt' },
        text: <>Congrats! You sold an item to <span className="font-bold">babyguava</span>.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
    },
    {
        id: 50,
        type: 'sold',
        user: { name: 'sneakerfan', avatar: 'https://media-photos.depop.com/b1/208926776/2882744348_0fefc068fb1043158cffd66a820426ed/U1.jpg', avatarHint: 'man posing' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg', hint: 'red sneaker' },
        text: <>Congrats! You sold an item to <span className="font-bold">sneakerfan</span>.</>,
        time: '10 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
    },
    {
        id: 51,
        type: 'sold',
        user: { name: 'vintagevibes', avatar: 'https://media-photos.depop.com/b1/300128244/2855041963_bfdf6553950344f9ad33aff2a22552d6/U1.jpg', avatarHint: 'woman smiling' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', hint: 'denim jacket' },
        text: <>Congrats! You sold an item to <span className="font-bold">vintagevibes</span>.</>,
        time: '12 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
    },
    {
        id: 52,
        type: 'sold',
        user: { name: 'dresslover', avatar: 'https://media-photos.depop.com/b0/4005007/567571312_Owhz3f62px/U1.jpg', avatarHint: 'woman in dress' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg', hint: 'summer dress' },
        text: <>Congrats! You sold an item to <span className="font-bold">dresslover</span>.</>,
        time: '15 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
    },
    {
        id: 53,
        type: 'sold',
        user: { name: 'bootcollector', avatar: 'https://media-photos.depop.com/b1/16185512/1435558689_d8d25e36adb4408eb7dc813dc20ae6e5/U1.jpg', avatarHint: 'man with glasses' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2494050065_05abde56c2994481a811361215d56fdf/P0.jpg', hint: 'leather boots' },
        text: <>Congrats! You sold an item to <span className="font-bold">bootcollector</span>.</>,
        time: '20 MINUTES AGO',
        cta: { text: 'Ship it' },
        unread: true,
    },
    {
        id: 3,
        type: 'followed',
        user: { name: 'chinaza', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'woman face', verified: true },
        text: <><span className="font-bold">chinaza</span> started following you.</>,
        time: '5 MINUTES AGO',
    },
    {
        id: 4,
        type: 'liked',
        user: { name: 'liviaevans', avatar: 'https://media-photos.depop.com/b1/9574717/1484554133_538fb1c9a51a49f387a82f47cfb522e4/U1.jpg', avatarHint: 'woman selfie' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg', hint: 'black t-shirt' },
        text: <><span className="font-bold">liviaevans</span> likes your item.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 17,
        type: 'liked',
        user: { name: 'retro_chic', avatar: 'https://media-photos.depop.com/b1/69957/2513682540_d678627cac454f7da4b01227bec12df4/U1.jpg', avatarHint: 'woman in hat' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg', hint: 'colorful sneakers' },
        text: <><span className="font-bold">retro_chic</span> likes your item.</>,
        time: '6 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 18,
        type: 'liked',
        user: { name: 'denim_dreams', avatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg', avatarHint: 'man with tattoos' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', hint: 'denim jeans' },
        text: <><span className="font-bold">denim_dreams</span> likes your item.</>,
        time: '7 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
     {
        id: 19,
        type: 'liked',
        user: { name: 'style_savvy', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'woman looking away' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', hint: 'blue jeans' },
        text: <><span className="font-bold">style_savvy</span> likes your item.</>,
        time: '8 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 20,
        type: 'liked',
        user: { name: 'vintage_finds', avatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg', avatarHint: 'woman posing' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg', hint: 'leather jacket' },
        text: <><span className="font-bold">vintage_finds</span> likes your item.</>,
        time: '9 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 64,
        type: 'liked',
        user: { name: 'modern_muse', avatar: 'https://media-photos.depop.com/b1/447954665/2538606260_e6fe48ec256d4e3b8b14e49ea3fb71cd/U1.jpg', avatarHint: 'woman portrait' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517825966_25f10079228047efab9d121a500acbe8/P0.jpg', hint: 'plaid skirt' },
        text: <><span className="font-bold">modern_muse</span> likes your item.</>,
        time: '10 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 65,
        type: 'liked',
        user: { name: 'archive_au', avatar: 'https://media-photos.depop.com/b1/208926776/2882744348_0fefc068fb1043158cffd66a820426ed/U1.jpg', avatarHint: 'man posing' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg', hint: 'yellow sneakers' },
        text: <><span className="font-bold">archive_au</span> likes your item.</>,
        time: '11 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 66,
        type: 'liked',
        user: { name: 'threads_n_trends', avatar: 'https://media-photos.depop.com/b1/300128244/2855041963_bfdf6553950344f9ad33aff2a22552d6/U1.jpg', avatarHint: 'woman smiling' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg', hint: 'checkered shirt' },
        text: <><span className="font-bold">threads_n_trends</span> likes your item.</>,
        time: '12 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 67,
        type: 'liked',
        user: { name: 'cozy_corner', avatar: 'https://media-photos.depop.com/b0/4005007/567571312_Owhz3f62px/U1.jpg', avatarHint: 'woman in dress' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2333051779_62165bd3e6354363baeac7479edd55d7/P0.jpg', hint: 'knitted sweater' },
        text: <><span className="font-bold">cozy_corner</span> likes your item.</>,
        time: '13 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 68,
        type: 'liked',
        user: { name: 'sunny_styles', avatar: 'https://media-photos.depop.com/b1/16185512/1435558689_d8d25e36adb4408eb7dc813dc20ae6e5/U1.jpg', avatarHint: 'man with glasses' },
        itemImage: { src: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg', hint: 'leather handbag' },
        text: <><span className="font-bold">sunny_styles</span> likes your item.</>,
        time: '14 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 69,
        type: 'liked',
        user: { name: 'thrift_threads', avatar: 'https://media-photos.depop.com/b1/9574717/1484554133_538fb1c9a51a49f387a82f47cfb522e4/U1.jpg', avatarHint: 'woman selfie' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg', hint: 'woman t-shirt' },
        text: <><span className="font-bold">thrift_threads</span> likes your item.</>,
        time: '15 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 70,
        type: 'liked',
        user: { name: 'grailed_gemz', avatar: 'https://media-photos.depop.com/b1/69957/2513682540_d678627cac454f7da4b01227bec12df4/U1.jpg', avatarHint: 'woman in hat' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg', hint: 'orange sneakers' },
        text: <><span className="font-bold">grailed_gemz</span> likes your item.</>,
        time: '16 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 71,
        type: 'liked',
        user: { name: 'vintage_vogue', avatar: 'https://media-photos.depop.com/b1/447954665/2538606260_e6fe48ec256d4e3b8b14e49ea3fb71cd/U1.jpg', avatarHint: 'woman portrait' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', hint: 'bomber jacket' },
        text: <><span className="font-bold">vintage_vogue</span> likes your item.</>,
        time: '17 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 72,
        type: 'liked',
        user: { name: '90s_nostalgia', avatar: 'https://media-photos.depop.com/b1/208926776/2882744348_0fefc068fb1043158cffd66a820426ed/U1.jpg', avatarHint: 'man posing' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg', hint: 'fashionable woman' },
        text: <><span className="font-bold">90s_nostalgia</span> likes your item.</>,
        time: '18 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 73,
        type: 'liked',
        user: { name: 'style_hunter', avatar: 'https://media-photos.depop.com/b1/300128244/2855041963_bfdf6553950344f9ad33aff2a22552d6/U1.jpg', avatarHint: 'woman smiling' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg', hint: 'leather shoes' },
        text: <><span className="font-bold">style_hunter</span> likes your item.</>,
        time: '19 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 74,
        type: 'liked',
        user: { name: 'streetwear_staples', avatar: 'https://media-photos.depop.com/b0/4005007/567571312_Owhz3f62px/U1.jpg', avatarHint: 'woman in dress' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517844097_309e3752e39a4ffda37c5ac7222542a9/P0.jpg', hint: 'winter coat' },
        text: <><span className="font-bold">streetwear_staples</span> likes your item.</>,
        time: '20 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 75,
        type: 'liked',
        user: { name: 'designer_deals', avatar: 'https://media-photos.depop.com/b1/16185512/1435558689_d8d25e36adb4408eb7dc813dc20ae6e5/U1.jpg', avatarHint: 'man with glasses' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg', hint: 'nature t-shirt' },
        text: <><span className="font-bold">designer_deals</span> likes your item.</>,
        time: '21 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 76,
        type: 'liked',
        user: { name: 'hat_hoarder', avatar: 'https://media-photos.depop.com/b1/9574717/1484554133_538fb1c9a51a49f387a82f47cfb522e4/U1.jpg', avatarHint: 'woman selfie' },
        itemImage: { src: 'https://media-photos.depop.com/r1/24152143/2433415968_9a75e370671e4428b6d15ba8f1b0c49f/P0.jpg', hint: 'fedora hat' },
        text: <><span className="font-bold">hat_hoarder</span> likes your item.</>,
        time: '22 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 77,
        type: 'liked',
        user: { name: 'denim_days', avatar: 'https://media-photos.depop.com/b1/69957/2513682540_d678627cac454f7da4b01227bec12df4/U1.jpg', avatarHint: 'woman in hat' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24488266/2751195471_5e55028ca57f49c48cf18a1ed9db97ee/P0.jpg', hint: 'denim shorts' },
        text: <><span className="font-bold">denim_days</span> likes your item.</>,
        time: '23 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 78,
        type: 'liked',
        user: { name: 'blouse_babe', avatar: 'https://media-photos.depop.com/b1/447954665/2538606260_e6fe48ec256d4e3b8b14e49ea3fb71cd/U1.jpg', avatarHint: 'woman portrait' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2333051779_62165bd3e6354363baeac7479edd55d7/P0.jpg', hint: 'flowy blouse' },
        text: <><span className="font-bold">blouse_babe</span> likes your item.</>,
        time: '24 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 79,
        type: 'liked',
        user: { name: 'boot_barn', avatar: 'https://media-photos.depop.com/b1/208926776/2882744348_0fefc068fb1043158cffd66a820426ed/U1.jpg', avatarHint: 'man posing' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2494050065_05abde56c2994481a811361215d56fdf/P0.jpg', hint: 'ankle boots' },
        text: <><span className="font-bold">boot_barn</span> likes your item.</>,
        time: '25 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 80,
        type: 'liked',
        user: { name: 'hoodie_heaven', avatar: 'https://media-photos.depop.com/b1/300128244/2855041963_bfdf6553950344f9ad33aff2a22552d6/U1.jpg', avatarHint: 'woman smiling' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg', hint: 'hoodie' },
        text: <><span className="font-bold">hoodie_heaven</span> likes your item.</>,
        time: '26 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 81,
        type: 'liked',
        user: { name: 'plaid_princess', avatar: 'https://media-photos.depop.com/b0/4005007/567571312_Owhz3f62px/U1.jpg', avatarHint: 'woman in dress' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517825966_25f10079228047efab9d121a500acbe8/P0.jpg', hint: 'plaid skirt' },
        text: <><span className="font-bold">plaid_princess</span> likes your item.</>,
        time: '27 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 82,
        type: 'liked',
        user: { name: 'sneaker_supreme', avatar: 'https://media-photos.depop.com/b1/16185512/1435558689_d8d25e36adb4408eb7dc813dc20ae6e5/U1.jpg', avatarHint: 'man with glasses' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg', hint: 'yellow sneakers' },
        text: <><span className="font-bold">sneaker_supreme</span> likes your item.</>,
        time: '28 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 83,
        type: 'liked',
        user: { name: 'shirt_shack', avatar: 'https://media-photos.depop.com/b1/9574717/1484554133_538fb1c9a51a49f387a82f47cfb522e4/U1.jpg', avatarHint: 'woman selfie' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg', hint: 'checkered shirt' },
        text: <><span className="font-bold">shirt_shack</span> likes your item.</>,
        time: '29 MINUTES AGO',
        cta: { text: 'Send offer' },
        unread: true,
    },
    {
        id: 5,
        type: 'offer_sent',
        user: { name: 'jrodgers', avatar: 'https://media-photos.depop.com/b1/9635983/2423246253_fc384ac79c4f4ae6be6ecc40a4f445df/U1.jpg', avatarHint: 'woman face' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg', hint: 'black t-shirt' },
        text: <><span className="font-bold">jrodgers</span> liked your item. Offer sent.</>,
        time: '5 MINUTES AGO',
    },
    {
        id: 10,
        type: 'offer_sent',
        user: { name: 'style_savvy', avatar: 'https://media-photos.depop.com/b1/280524958/2344797374_64b08a8e14a2414d8d565ac9ab600a13/U1.jpg', avatarHint: 'woman looking away' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', hint: 'blue jeans' },
        text: <><span className="font-bold">style_savvy</span> liked your item. Offer sent.</>,
        time: '15 MINUTES AGO',
    },
    {
        id: 11,
        type: 'offer_sent',
        user: { name: 'retro_gems', avatar: 'https://media-photos.depop.com/b1/5460631/2665916369_b9116adf1a1e49678ea5b99b7c7d2c2e/U1.jpg', avatarHint: 'woman portrait' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg', hint: 'plain t-shirt' },
        text: <><span className="font-bold">retro_gems</span> liked your item. Offer sent.</>,
        time: '20 MINUTES AGO',
    },
    {
        id: 12,
        type: 'offer_sent',
        user: { name: 'denim_dude', avatar: 'https://media-photos.depop.com/b1/7925445/2336334378_9728740e32b644a9b4cdaae62f29a69c/U1.jpg', avatarHint: 'man profile' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', hint: 'denim jeans' },
        text: <><span className="font-bold">denim_dude</span> liked your item. Offer sent.</>,
        time: '22 MINUTES AGO',
    },
    {
        id: 13,
        type: 'offer_sent',
        user: { name: 'molly_mae', avatar: 'https://media-photos.depop.com/b1/17534857/2411345722_a051d45695fa40cea80a77579dade3ce/U1.jpg', avatarHint: 'woman model' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg', hint: 'white dress' },
        text: <><span className="font-bold">molly_mae</span> liked your item. Offer sent.</>,
        time: '30 MINUTES AGO',
    },
    {
        id: 14,
        type: 'offer_sent',
        user: { name: 'vintage_finds', avatar: 'https://media-photos.depop.com/b1/10967746/1527070493_7e17c00e47854b7c86f3b3cc675f41d5/U1.jpg', avatarHint: 'woman posing' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg', hint: 'leather jacket' },
        text: <><span className="font-bold">vintage_finds</span> liked your item. Offer sent.</>,
        time: '35 MINUTES AGO',
    },
    {
        id: 15,
        type: 'offer_sent',
        user: { name: '5evak', avatar: 'https://media-photos.depop.com/b0/24488266/873811200_d7f7e631796f49908aba5ca93d202d1c/U1.jpg', avatarHint: 'man profile picture' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg', hint: 'plain t-shirt' },
        text: <><span className="font-bold">5evak</span> liked your item. Offer sent.</>,
        time: '40 MINUTES AGO',
    },
    {
        id: 16,
        type: 'offer_sent',
        user: { name: 'payne_ella136', avatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg', avatarHint: 'woman smiling' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg', hint: 'red sneaker' },
        text: <><span className="font-bold">payne_ella136</span> liked your item. Offer sent.</>,
        time: '45 MINUTES AGO',
    },
    {
        id: 6,
        type: 'discounted',
        user: { name: 'babyguava', avatar: 'https://media-photos.depop.com/b1/447954665/2538606260_e6fe48ec256d4e3b8b14e49ea3fb71cd/U1.jpg', avatarHint: 'woman portrait' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg', hint: 'black t-shirt' },
        text: <><span className="font-bold">babyguava</span> discounted an item you liked to <b>£30</b></>,
        time: '5 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 60,
        type: 'discounted',
        user: { name: 'retro_chic', avatar: 'https://media-photos.depop.com/b1/208926776/2882744348_0fefc068fb1043158cffd66a820426ed/U1.jpg', avatarHint: 'man posing' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg', hint: 'colorful sneakers' },
        text: <><span className="font-bold">retro_chic</span> discounted an item you liked to <b>$55</b></>,
        time: '10 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 61,
        type: 'discounted',
        user: { name: 'denim_dreams', avatar: 'https://media-photos.depop.com/b1/300128244/2855041963_bfdf6553950344f9ad33aff2a22552d6/U1.jpg', avatarHint: 'woman smiling' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', hint: 'denim jeans' },
        text: <><span className="font-bold">denim_dreams</span> discounted an item you liked to <b>$40</b></>,
        time: '15 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 62,
        type: 'discounted',
        user: { name: 'style_savvy', avatar: 'https://media-photos.depop.com/b0/4005007/567571312_Owhz3f62px/U1.jpg', avatarHint: 'woman in dress' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg', hint: 'blue jeans' },
        text: <><span className="font-bold">style_savvy</span> discounted an item you liked to <b>$25</b></>,
        time: '20 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 63,
        type: 'discounted',
        user: { name: 'vintage_finds', avatar: 'https://media-photos.depop.com/b1/16185512/1435558689_d8d25e36adb4408eb7dc813dc20ae6e5/U1.jpg', avatarHint: 'man with glasses' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg', hint: 'leather jacket' },
        text: <><span className="font-bold">vintage_finds</span> discounted an item you liked to <b>$65</b></>,
        time: '25 MINUTES AGO',
        cta: { text: 'Buy now' },
        unread: true,
    },
    {
        id: 7,
        type: 'bagged',
        user: { name: 'Someone', avatar: 'https://media-photos.depop.com/b1/9574717/1484554133_538fb1c9a51a49f387a82f47cfb522e4/U1.jpg', avatarHint: 'woman selfie' },
        itemImage: { src: 'https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg', hint: 'black t-shirt' },
        text: "Someone bagged your item but didn't check out",
        time: '5 MINUTES AGO',
        cta: { text: 'Send offer' }
    },
    {
        id: 9,
        type: 'followed',
        user: { name: 'kortum', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'man in hat', verified: true },
        text: <><span className="font-bold">kortum</span> started following you.</>,
        time: '5 MINUTES AGO',
        cta: { text: 'Follow' }
    }
];

const NotificationItem = ({ notification }: { notification: Notification }) => {
    const isUserAndItem = notification.user.avatar && notification.itemImage;
    const isUserOnly = notification.user.avatar && !notification.itemImage;
    const isItemOnly = !notification.user.avatar && notification.itemImage;

    const renderAction = () => {
        if (notification.cta) {
            const button = <Button size="sm" className="h-7 px-3 text-xs font-semibold bg-foreground text-background hover:bg-foreground/90 rounded-md">{notification.cta.text}</Button>;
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

        if (isUserAndItem || notification.type === 'offer_sent') {
            return (
                <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                    <Image src={notification.itemImage!.src} alt={notification.itemImage!.hint} data-ai-hint={notification.itemImage!.hint} width={48} height={48} className="object-cover w-full h-full" />
                </div>
            )
        }
        
        return <div className="w-12"></div>; // Keep alignment for other types
    }

    return (
        <div className={cn("flex items-center gap-3 py-3 px-4 border-b font-body text-[12px]", notification.unread && "bg-accent")}>
            <div className="relative w-12 h-12 flex-shrink-0">
                <Avatar className="h-12 w-12">
                    <AvatarImage src={notification.user.avatar} data-ai-hint={notification.user.avatarHint} />
                    <AvatarFallback>{notification.user.name.substring(0,1).toUpperCase()}</AvatarFallback>
                </Avatar>
                {notification.user.verified && (
                    <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full flex items-center justify-center border-2 border-background">
                        <Check className="w-2 h-2 text-white" />
                    </div>
                )}
            </div>

            <div className="flex-grow min-w-0">
                <p className="text-foreground font-normal text-[12px]">{notification.text}</p>
                <p className="text-muted-foreground uppercase mt-0.5 text-[10px]">{notification.time}</p>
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

        // This covers other unread types like discounted, bagged, etc.
        // For now, let's show them if they are unread and client is mounted.
        // You might want to tie these to other simulation counts later.
        if (['discounted', 'bagged'].includes(notification.type)) {
            return true;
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
                    <h1 className="text-[16px] font-bold">Notifications</h1>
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

    