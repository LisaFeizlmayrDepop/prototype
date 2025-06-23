
"use client";

import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, Filter, Ticket, Copy, ChevronRight, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSimulation } from '@/contexts/simulation-context';
import React from 'react';
import { cn } from '@/lib/utils';

type MessageType = 'buyer_offer' | 'seller_offer' | 'message' | 'depop_message' | 'special_offer' | 'dismissed_offer' | 'bought' | 'sold' | 'outgoing_read';

interface Message {
  id: number;
  type: MessageType;
  user: {
    name: string;
    avatar: string;
    avatarHint: string;
  };
  text: string;
  time: string;
  unread: boolean;
  itemImage?: string;
  itemImageHint?: string;
  price?: string;
}

const messages: Message[] = [
    {
        id: 101,
        type: 'seller_offer',
        user: { name: 'retro_chic', avatar: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=50&h=50&fit=crop', avatarHint: 'woman in blazer' },
        text: 'You received an offer',
        price: '$45.00',
        time: '1m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1551489186-cf8726f514f8?w=100&h=100&fit=crop',
        itemImageHint: 'colorful sneakers'
    },
    {
        id: 102,
        type: 'seller_offer',
        user: { name: 'denim_dreams', avatar: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=40&h=40&fit=crop', avatarHint: 'man with tattoos' },
        text: 'You received an offer',
        price: '$38.00',
        time: '2m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=100&h=100&fit=crop',
        itemImageHint: 'denim jeans'
    },
    {
        id: 103,
        type: 'seller_offer',
        user: { name: 'style_savvy', avatar: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=50&h=50&fit=crop', avatarHint: 'woman looking away' },
        text: 'You received an offer',
        price: '$22.00',
        time: '5m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100&h=100&fit=crop',
        itemImageHint: 'blue jeans'
    },
    {
        id: 104,
        type: 'seller_offer',
        user: { name: 'retro_gems', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop', avatarHint: 'woman portrait' },
        text: 'You received an offer',
        price: '$8.00',
        time: '10m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=100&h=100&fit=crop',
        itemImageHint: 'plain t-shirt'
    },
    {
        id: 105,
        type: 'seller_offer',
        user: { name: 'denim_dude', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop', avatarHint: 'man profile' },
        text: 'You received an offer',
        price: '$35.00',
        time: '12m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=100&h=100&fit=crop',
        itemImageHint: 'denim jeans'
    },
    {
        id: 106,
        type: 'seller_offer',
        user: { name: 'molly_mae', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=50&h=50&fit=crop', avatarHint: 'woman model' },
        text: 'You received an offer',
        price: '$20.00',
        time: '15m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1595531402034-e41b2c45e7ca?w=100&h=100&fit=crop',
        itemImageHint: 'white dress'
    },
    {
        id: 107,
        type: 'seller_offer',
        user: { name: 'vintage_finds', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=50&h=50&fit=crop', avatarHint: 'woman posing' },
        text: 'You received an offer',
        price: '$70.00',
        time: '20m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1575517111478-7f6afd0973db?w=100&h=100&fit=crop',
        itemImageHint: 'leather jacket'
    },
    {
        id: 108,
        type: 'seller_offer',
        user: { name: '5evak', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop', avatarHint: 'man profile picture' },
        text: 'You received an offer',
        price: '$900.00',
        time: '22m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=100&h=100&fit=crop',
        itemImageHint: 'plain t-shirt'
    },
    {
        id: 109,
        type: 'seller_offer',
        user: { name: 'payne_ella136', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop', avatarHint: 'woman smiling' },
        text: 'You received an offer',
        price: '$950.00',
        time: '25m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1591047139829-d916bb69a6c3?w=100&h=100&fit=crop',
        itemImageHint: 'beige coat'
    },
    {
        id: 110,
        type: 'seller_offer',
        user: { name: 'usretro', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop', avatarHint: 'woman portrait' },
        text: 'You received an offer',
        price: '$920.00',
        time: '30m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=100&h=100&fit=crop',
        itemImageHint: 'denim jeans'
    },
    {
        id: 111,
        type: 'seller_offer',
        user: { name: 'thriftgod', avatar: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=40&h=40&fit=crop', avatarHint: 'dog wearing glasses' },
        text: 'You received an offer',
        price: '$60.00',
        time: '32m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100&h=100&fit=crop',
        itemImageHint: 'patterned t-shirt'
    },
    {
        id: 112,
        type: 'seller_offer',
        user: { name: 'stylequeen', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=40&h=40&fit=crop', avatarHint: 'woman fashion model' },
        text: 'You received an offer',
        price: '$100.00',
        time: '35m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1593030103050-5422c343de05?w=100&h=100&fit=crop',
        itemImageHint: 'brown jacket'
    },
    {
        id: 46,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/e53e3e/FFFFFF.png?text=D', avatarHint: 'Depop logo D' },
        text: 'Your payout is on the way!',
        time: '1m ago',
        unread: true,
    },
    {
        id: 47,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/e53e3e/FFFFFF.png?text=D', avatarHint: 'Depop logo D' },
        text: 'Action required: Please verify your identity.',
        time: '2m ago',
        unread: true,
    },
    {
        id: 48,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/e53e3e/FFFFFF.png?text=D', avatarHint: 'Depop logo D' },
        text: 'Fee-free selling starts this weekend!',
        time: '3m ago',
        unread: true,
    },
    {
        id: 32,
        type: 'message',
        user: { name: 'threads_n_trends', avatar: 'https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?w=40&h=40&fit=crop', avatarHint: 'woman looking down' },
        text: 'Hey! Is this still up for grabs?',
        time: '1m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1588117367389-92144391c4a3?w=64&h=64&fit=crop',
        itemImageHint: 'checkered shirt'
    },
    {
        id: 33,
        type: 'message',
        user: { name: 'archive_au', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop', avatarHint: 'woman portrait smiling' },
        text: 'Can I see more pictures?',
        time: '2m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=64&h=64&fit=crop',
        itemImageHint: 'yellow sneakers'
    },
    {
        id: 34,
        type: 'message',
        user: { name: 'denim_dreams', avatar: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=40&h=40&fit=crop', avatarHint: 'man with tattoos' },
        text: 'What are the measurements?',
        time: '3m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=64&h=64&fit=crop',
        itemImageHint: 'blue jeans flat lay'
    },
    {
        id: 35,
        type: 'message',
        user: { name: 'cozy_corner', avatar: 'https://images.unsplash.com/photo-1512413318999-52b5832c9bae?w=40&h=40&fit=crop', avatarHint: 'woman in sweater' },
        text: 'is the price negotiable?',
        time: '4m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1574945901103-3485a535b719?w=64&h=64&fit=crop',
        itemImageHint: 'knitted sweater'
    },
    {
        id: 36,
        type: 'message',
        user: { name: 'sunny_styles', avatar: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=40&h=40&fit=crop', avatarHint: 'woman in sunglasses' },
        text: 'Hi, would you ship to Canada?',
        time: '5m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=64&h=64&fit=crop',
        itemImageHint: 'leather handbag'
    },
    {
        id: 27,
        type: 'bought',
        user: { name: 'retrorevival', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=40&h=40&fit=crop', avatarHint: 'man smiling' },
        text: 'You bought this item for $28',
        price: '$28',
        time: '1m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1574281392454-3ea54a54a4a2?w=64&h=64&fit=crop',
        itemImageHint: 'graphic t-shirt'
    },
    {
        id: 28,
        type: 'bought',
        user: { name: 'urbanthreads', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop', avatarHint: 'woman model' },
        text: 'You bought this item for $65',
        price: '$65',
        time: '2m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1551489186-cf8726f514f8?w=64&h=64&fit=crop',
        itemImageHint: 'colorful sneakers'
    },
    {
        id: 29,
        type: 'bought',
        user: { name: 'stylesource', avatar: 'https://images.unsplash.com/photo-1542206395-9feb3edaa68d?w=40&h=40&fit=crop', avatarHint: 'woman smiling' },
        text: 'You bought this item for $45',
        price: '$45',
        time: '3m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1596755094514-7e842b8e9d29?w=64&h=64&fit=crop',
        itemImageHint: 'denim shorts'
    },
    {
        id: 30,
        type: 'bought',
        user: { name: 'chicfinds', avatar: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=40&h=40&fit=crop', avatarHint: 'woman portrait' },
        text: 'You bought this item for $120',
        price: '$120',
        time: '4m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=64&h=64&fit=crop',
        itemImageHint: 'leather handbag'
    },
    {
        id: 31,
        type: 'bought',
        user: { name: 'nextup', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop', avatarHint: 'man smiling' },
        text: 'You bought this item for $32',
        price: '$32',
        time: '5m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=64&h=64&fit=crop',
        itemImageHint: 'grey tracksuit'
    },
    {
        id: 13,
        type: 'buyer_offer',
        user: {
          name: '5evak',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop',
          avatarHint: 'man profile'
        },
        text: 'Offer received',
        price: '$820.00',
        time: '10m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=64&h=64&fit=crop',
        itemImageHint: 'plain t-shirt',
    },
    {
        id: 14,
        type: 'buyer_offer',
        user: {
          name: 'payne_ella136',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop',
          avatarHint: 'woman smiling'
        },
        text: 'Offer received',
        price: '$820.00',
        time: '15m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1591047139829-d916bb69a6c3?w=100&h=100&fit=crop',
        itemImageHint: 'beige coat',
    },
    {
        id: 15,
        type: 'buyer_offer',
        user: {
          name: 'usretro',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop',
          avatarHint: 'woman portrait'
        },
        text: 'Offer received',
        price: '$820.00',
        time: '25m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=100&h=100&fit=crop',
        itemImageHint: 'denim jeans',
    },
    {
        id: 16,
        type: 'buyer_offer',
        user: {
          name: 'thriftgod',
          avatar: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=40&h=40&fit=crop',
          avatarHint: 'dog glasses'
        },
        text: 'Offer received',
        price: '$55.00',
        time: '30m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=64&h=64&fit=crop',
        itemImageHint: 'patterned t-shirt',
    },
    {
        id: 17,
        type: 'buyer_offer',
        user: {
          name: 'stylequeen',
          avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=40&h=40&fit=crop',
          avatarHint: 'woman fashion model'
        },
        text: 'Offer received',
        price: '$95.00',
        time: '35m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1593030103050-5422c343de05?w=64&h=64&fit=crop',
        itemImageHint: 'brown jacket',
    },
    {
        id: 2,
        type: 'sold',
        user: { name: 'buyer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop', avatarHint: 'woman smiling' },
        text: 'You sold this item for £50',
        price: '£50',
        time: '20m ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1598554747476-8f42a715aaa4?w=64&h=64&fit=crop',
        itemImageHint: 'black coat'
    },
    {
        id: 18,
        type: 'sold',
        user: { name: 'fashionista', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=40&h=40&fit=crop', avatarHint: 'woman posing' },
        text: 'You sold this item for $10',
        price: '$10',
        time: '1h ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=64&h=64&fit=crop',
        itemImageHint: 'plain t-shirt',
    },
    {
        id: 19,
        type: 'sold',
        user: { name: 'sneakerhead', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop', avatarHint: 'woman portrait' },
        text: 'You sold this item for $85',
        price: '$85',
        time: '2h ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=64&h=64&fit=crop',
        itemImageHint: 'red sneaker'
    },
    {
        id: 20,
        type: 'sold',
        user: { name: 'vintagevibes', avatar: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=40&h=40&fit=crop', avatarHint: 'dog glasses' },
        text: 'You sold this item for $45',
        price: '$45',
        time: '3h ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1584735174965-48c48d7edfde?w=64&h=64&fit=crop',
        itemImageHint: 'denim jacket'
    },
    {
        id: 21,
        type: 'sold',
        user: { name: 'dresslover', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=40&h=40&fit=crop', avatarHint: 'woman fashion model' },
        text: 'You sold this item for $30',
        price: '$30',
        time: '4h ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=64&h=64&fit=crop',
        itemImageHint: 'summer dress'
    },
    {
        id: 6,
        type: 'message',
        user: { name: 'VintageFinds', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=40&h=40&fit=crop', avatarHint: 'woman posing' },
        text: 'Is this still available?',
        time: '5h ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1575517111478-7f6afd0973db?w=64&h=64&fit=crop',
        itemImageHint: 'leather jacket'
    },
    {
        id: 7,
        type: 'message',
        user: { name: 'RetroGems', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop', avatarHint: 'woman portrait' },
        text: 'Can you do a bundle deal?',
        time: '6h ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=100&h=100&fit=crop',
        itemImageHint: 'plain t-shirt'
    },
    {
        id: 8,
        type: 'message',
        user: { name: 'StyleSavvy', avatar: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=50&h=50&fit=crop', avatarHint: 'woman looking away' },
        text: 'What are the measurements?',
        time: '7h ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100&h=100&fit=crop',
        itemImageHint: 'blue jeans'
    },
    // Static messages
    {
        id: 3,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/e53e3e/FFFFFF.png?text=D', avatarHint: 'Depop logo D' },
        text: 'Important update: Our selling fees are changing.',
        time: '1h ago',
        unread: false,
    },
    {
        id: 45,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/e53e3e/FFFFFF.png?text=D', avatarHint: 'Depop logo D' },
        text: 'Reminder: Update your shipping preferences.',
        time: '1w ago',
        unread: false,
    },
    {
        id: 4,
        type: 'message',
        user: { name: 'DenimDude', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop', avatarHint: 'man profile' },
        text: 'Hey! What\'s the waist measurement on those jeans?',
        time: '3h ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=64&h=64&fit=crop',
        itemImageHint: 'denim jeans'
    },
    {
        id: 5,
        type: 'outgoing_read',
        user: { name: 'molly mae', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop', avatarHint: 'woman model' },
        text: 'You: Hi! Is this dress still available?',
        time: '4h ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1595531402034-e41b2c45e7ca?w=100&h=100&fit=crop',
        itemImageHint: 'white dress'
    },
    {
        id: 10,
        type: 'bought',
        user: { name: 'seller3', avatar: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=40&h=40&fit=crop', avatarHint: 'man portrait' },
        text: 'You bought this item for £42',
        price: '£42',
        time: '2d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1591047139829-d916bb69a6c3?w=64&h=64&fit=crop',
        itemImageHint: 'beige coat'
    },
    {
        id: 11,
        type: 'bought',
        user: { name: 'seller4', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=40&h=40&fit=crop', avatarHint: 'woman smiling' },
        text: 'You bought this item for £15',
        price: '£15',
        time: '2d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1516762689617-e1cff2b4b94f?w=64&h=64&fit=crop',
        itemImageHint: 'striped shirt'
    },
    {
        id: 12,
        type: 'bought',
        user: { name: 'seller5', avatar: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=40&h=40&fit=crop', avatarHint: 'man beanie' },
        text: 'You bought this item for £90',
        price: '£90',
        time: '3d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1593769654542-a791c1072a39?w=64&h=64&fit=crop',
        itemImageHint: 'handbag'
    },
    {
        id: 37,
        type: 'message',
        user: { name: 'ThriftThreads', avatar: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=40&h=40&fit=crop', avatarHint: 'woman yellow sweater' },
        text: 'Can I get a discount for a bundle?',
        time: '4d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=64&h=64&fit=crop',
        itemImageHint: 'woman t-shirt'
    },
    {
        id: 38,
        type: 'outgoing_read',
        user: { name: 'grailed_gemz', avatar: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=40&h=40&fit=crop', avatarHint: 'man white t-shirt' },
        text: 'You: Yep, still available!',
        time: '4d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=64&h=64&fit=crop',
        itemImageHint: 'orange sneakers'
    },
    {
        id: 39,
        type: 'bought',
        user: { name: 'seller6', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop', avatarHint: 'man portrait' },
        text: 'You bought this item for £25',
        price: '£25',
        time: '5d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1579566346927-26d3d3f8c74d?w=64&h=64&fit=crop',
        itemImageHint: 'hoodie'
    },
    {
        id: 40,
        type: 'message',
        user: { name: 'VintageVogue', avatar: 'https://images.unsplash.com/photo-1488426862026-39b1ac7075d4?w=40&h=40&fit=crop', avatarHint: 'woman red hat' },
        text: 'Do you have this in another size?',
        time: '5d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=64&h=64&fit=crop',
        itemImageHint: 'plaid skirt'
    },
    {
        id: 41,
        type: 'sold',
        user: { name: 'past_buyer_6', avatar: 'https://images.unsplash.com/photo-1531123414780-f74242c2b052?w=40&h=40&fit=crop', avatarHint: 'woman portrait' },
        text: 'You sold this item for $42',
        price: '$42',
        time: '5d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=64&h=64&fit=crop',
        itemImageHint: 'fashionable woman'
    },
    {
        id: 42,
        type: 'message',
        user: { name: '90s_Nostalgia', avatar: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=40&h=40&fit=crop', avatarHint: 'woman bangs' },
        text: 'Could you post a picture of the back?',
        time: '6d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1560256849-389b2a57567b?w=64&h=64&fit=crop',
        itemImageHint: 'bomber jacket'
    },
    {
        id: 43,
        type: 'outgoing_read',
        user: { name: 'style_hunter', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=40&h=40&fit=crop', avatarHint: 'man beard' },
        text: 'You: Sorry, it just sold!',
        time: '6d ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1581655353564-df123a5fa2d0?w=64&h=64&fit=crop',
        itemImageHint: 'leather shoes'
    },
    {
        id: 44,
        type: 'bought',
        user: { name: 'seller7', avatar: 'https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=40&h=40&fit=crop', avatarHint: 'woman smiling' },
        text: 'You bought this item for £78',
        price: '£78',
        time: '1w ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1541089404513-5096a6a0d42a?w=64&h=64&fit=crop',
        itemImageHint: 'winter coat'
    },
    {
        id: 22,
        type: 'sold',
        user: { name: 'past_buyer_1', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop', avatarHint: 'woman portrait' },
        text: 'You sold this item for $35',
        price: '$35',
        time: '1w ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1554967533-b1567a978a48?w=64&h=64&fit=crop',
        itemImageHint: 'nature t-shirt'
    },
    {
        id: 23,
        type: 'sold',
        user: { name: 'past_buyer_2', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop', avatarHint: 'man smiling' },
        text: 'You sold this item for $18',
        price: '$18',
        time: '1w ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1533055640235-3f38933453b6?w=64&h=64&fit=crop',
        itemImageHint: 'fedora hat'
    },
    {
        id: 24,
        type: 'sold',
        user: { name: 'past_buyer_3', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop', avatarHint: 'woman smiling' },
        text: 'You sold this item for $22',
        price: '$22',
        time: '2w ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=64&h=64&fit=crop',
        itemImageHint: 'denim shorts'
    },
    {
        id: 25,
        type: 'sold',
        user: { name: 'past_buyer_4', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop', avatarHint: 'woman model' },
        text: 'You sold this item for $30',
        price: '$30',
        time: '2w ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1594904351111-a072f877249a?w=64&h=64&fit=crop',
        itemImageHint: 'flowy blouse'
    },
    {
        id: 26,
        type: 'sold',
        user: { name: 'past_buyer_5', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=40&h=40&fit=crop', avatarHint: 'woman posing' },
        text: 'You sold this item for $60',
        price: '$60',
        time: '3w ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=64&h=64&fit=crop',
        itemImageHint: 'ankle boots'
    }
];


const MessageItem = ({ msg }: { msg: Message }) => {
    const router = useRouter();
    const [x, setX] = React.useState(0);
    const [isSwiping, setIsSwiping] = React.useState(false);
    const dragStartX = React.useRef(0);
    const itemRef = React.useRef<HTMLDivElement>(null);
    const isBuyerOffer = msg.type === 'buyer_offer';

    // Width of all action buttons combined
    const maxSwipe = -240;

    const handleInteractionStart = (clientX: number) => {
        if (!isBuyerOffer) return;
        dragStartX.current = clientX;
        setIsSwiping(true);
        if (itemRef.current) {
            itemRef.current.style.transition = 'none';
        }
    };

    const handleInteractionMove = (clientX: number) => {
        if (!isSwiping || !isBuyerOffer) return;
        const deltaX = clientX - dragStartX.current;
        // Allow only left swipe (revealing actions on right)
        if (deltaX < 0) {
            setX(Math.max(deltaX, maxSwipe));
        }
    };

    const handleInteractionEnd = () => {
        if (!isSwiping || !isBuyerOffer) return;
        setIsSwiping(false);
        if (itemRef.current) {
            itemRef.current.style.transition = 'transform 0.2s ease-out';
        }
        // Snap open or closed
        if (x < maxSwipe / 2) {
            setX(maxSwipe);
        } else {
            setX(0);
        }
    };

    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => handleInteractionStart(e.touches[0].clientX);
    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => handleInteractionMove(e.touches[0].clientX);
    
    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault(); // prevent text selection
        handleInteractionStart(e.clientX);
    };
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => handleInteractionMove(e.clientX);
    
    const handleMouseUpOrLeave = () => {
        if (isSwiping) {
            handleInteractionEnd();
        }
    };

    const handleClick = (e: React.MouseEvent) => {
        // If swiped, click resets the swipe. Otherwise, navigate.
        if (x !== 0) {
            e.preventDefault();
            setX(0);
        } else {
            router.push(`/chat/${msg.id}`);
        }
    };

    const handleActionClick = (e: React.MouseEvent, action: string) => {
        e.stopPropagation();
        // In a real app, you'd perform an action here.
        console.log(`Action: ${action} for offer ${msg.id}`);
        setX(0); // Close the swipe menu after action
    };

    const renderContent = () => {
        switch (msg.type) {
            case 'bought':
                return <p className={cn("text-sm text-foreground truncate", msg.unread && "font-bold")}>👛 {msg.text}</p>;
            case 'sold':
                return <p className={cn("text-sm text-foreground truncate", msg.unread && "font-bold")}>🎉 {msg.text}</p>;
            case 'buyer_offer':
                return <p className="text-sm font-semibold flex items-center gap-1.5"><span>💰</span><span>{msg.text}: {msg.price}</span></p>;
            case 'seller_offer':
                return <p className="text-sm font-semibold flex items-center gap-1.5"><Ticket className="w-4 h-4" /><span>{msg.text}: {msg.price}</span></p>;
            case 'outgoing_read':
                return (
                    <div className="flex items-center gap-1.5">
                        <CheckCheck className="w-4 h-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground truncate">{msg.text}</p>
                    </div>
                );
            case 'message':
                return <p className="text-sm text-foreground truncate">{msg.text}</p>;
            case 'depop_message':
            case 'special_offer':
            case 'dismissed_offer':
            default:
                return <p className="text-sm text-muted-foreground truncate">{msg.text}</p>;
        }
    };

    return (
        <li className="relative overflow-hidden border-b bg-muted">
            {isBuyerOffer && (
                <div className="absolute inset-y-0 right-0 flex items-center text-sm font-medium">
                    <button onClick={(e) => handleActionClick(e, 'Accept')} className="h-full w-20 flex items-center justify-center bg-sky-500 text-white hover:bg-sky-600 transition-colors">Accept</button>
                    <button onClick={(e) => handleActionClick(e, 'Counter')} className="h-full w-20 flex items-center justify-center bg-slate-400 text-white hover:bg-slate-500 transition-colors">Counter</button>
                    <button onClick={(e) => handleActionClick(e, 'Decline')} className="h-full w-20 flex items-center justify-center bg-slate-500 text-white hover:bg-slate-600 transition-colors">Decline</button>
                </div>
            )}
            <div
                ref={itemRef}
                style={{ transform: `translateX(${x}px)` }}
                className="relative bg-background w-full"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleInteractionEnd}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUpOrLeave}
                onMouseLeave={handleMouseUpOrLeave}
                onClick={handleClick}
            >
                <div className="px-4 py-3 flex items-center gap-4 hover:bg-accent cursor-pointer transition-colors">
                    <Avatar className="h-12 w-12 border flex-shrink-0">
                        <AvatarImage src={msg.user.avatar} alt={msg.user.avatarHint} data-ai-hint={msg.user.avatarHint} />
                        <AvatarFallback>{msg.user.name.substring(0, 1).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                            {msg.unread && <div className="w-2 h-2 rounded-full bg-red-500"></div>}
                            <p className="font-bold truncate">{msg.user.name}</p>
                        </div>
                        {renderContent()}
                        <p className="text-xs text-muted-foreground mt-0.5">{msg.time}</p>
                    </div>
                    {msg.itemImage && (
                        <div className="ml-auto flex-shrink-0 w-12 h-12 rounded-md overflow-hidden bg-muted border">
                            <Image src={msg.itemImage} alt={msg.itemImageHint || 'Item'} data-ai-hint={msg.itemImageHint || ''} width={48} height={48} className="object-cover w-full h-full" />
                        </div>
                    )}
                </div>
            </div>
        </li>
    );
};

const filterPillsConfig = [
    { id: 'all', label: 'All' },
    { id: 'selling_offers', label: 'Selling offers', type: 'seller_offer' },
    { id: 'to_ship', label: 'To ship', type: 'sold' },
    { id: 'unread', label: 'Unread', type: 'message' },
    { id: 'account', label: 'Account', type: 'depop_message' },
] as const;

type FilterType = typeof filterPillsConfig[number]['id'];


export default function TestingTab() {
  const router = useRouter();
  const { offerCount, saleCount, purchaseCount, messageCount, depopMessageCount, likeCount, userType, sellerOfferCount } = useSimulation();
  const [isMounted, setIsMounted] = React.useState(false);
  const [showUnreadOnly, setShowUnreadOnly] = React.useState(false);
  const [activeFilter, setActiveFilter] = React.useState<FilterType>('all');

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const hasUnreadNotifications = isMounted && (likeCount > 0 || saleCount > 0);
  
  const header = (
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-2 flex justify-between items-center border-b">
          <div className="w-20"></div> {/* Spacer */}
          <h1 className="text-xl font-bold text-center">Testing</h1>
          <div className="flex items-center gap-0 w-20 justify-end">
              <Button variant={showUnreadOnly ? "secondary" : "ghost"} size="icon" className="h-9 w-9" onClick={() => setShowUnreadOnly(!showUnreadOnly)}>
                  <Filter className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="icon" className="relative h-9 w-9" onClick={() => router.push('/notifications')}>
                  <Bell className="w-6 h-6" />
                  {hasUnreadNotifications && (
                      <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-red-500 ring-1 ring-background"></div>
                  )}
              </Button>
          </div>
      </header>
  );

  const filterPills = (
    <div className="px-4 py-3 border-b bg-background">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {filterPillsConfig.map(pill => (
                <Button
                    key={pill.id}
                    variant={activeFilter === pill.id ? 'default' : 'outline'}
                    size="sm"
                    className="rounded-full font-semibold px-4 whitespace-nowrap h-8"
                    onClick={() => setActiveFilter(pill.id)}
                >
                    {pill.label}
                </Button>
            ))}
        </div>
    </div>
  );

  const allBuyerOffers = messages.filter(msg => msg.type === 'buyer_offer');
  const allSellerOffers = messages.filter(msg => msg.type === 'seller_offer');
  const allSimulatedSold = messages.filter(msg => msg.type === 'sold' && msg.unread);
  const allSimulatedBought = messages.filter(msg => msg.type === 'bought' && msg.unread);
  const allSimulatedMessages = messages.filter(msg => msg.type === 'message' && msg.unread);
  const allDepopMessages = messages.filter(msg => msg.type === 'depop_message' && msg.unread);

  const isSimulated = (msg: Message) => {
    if (!isMounted || !msg.unread) return false;
    if (msg.type === 'buyer_offer') {
        const index = allBuyerOffers.findIndex(o => o.id === msg.id);
        return index < offerCount;
    }
    if (msg.type === 'seller_offer') {
        const index = allSellerOffers.findIndex(o => o.id === msg.id);
        return index < sellerOfferCount;
    }
    if (msg.type === 'sold') {
        const index = allSimulatedSold.findIndex(s => s.id === msg.id);
        return index < saleCount;
    }
    if (msg.type === 'bought') {
        const index = allSimulatedBought.findIndex(b => b.id === msg.id);
        return index < purchaseCount;
    }
    if (msg.type === 'message') {
        const index = allSimulatedMessages.findIndex(m => m.id === msg.id);
        return index < messageCount;
    }
    if (msg.type === 'depop_message') {
        const index = allDepopMessages.findIndex(m => m.id === msg.id);
        return index < depopMessageCount;
    }
    return false;
  }

  let displayedMessages;

  if (activeFilter !== 'all') {
      const filterType = filterPillsConfig.find(p => p.id === activeFilter)?.type;
      // When a filter is active, ONLY show simulated updates of that type
      displayedMessages = messages.filter(msg => msg.type === filterType && isSimulated(msg));
  } else {
      // When filter is 'all', show simulated updates for everyone,
      // and read messages for HVS user type.
      displayedMessages = messages.filter(msg => {
          if (isSimulated(msg)) return true;
          // For HVS, show static (already read) messages. For beginners, don't.
          if (!msg.unread && userType === 'hvs') {
            return true;
          }
           if (msg.unread && userType === 'beginner') {
                return isSimulated(msg);
           }
          return false;
      });
  }
  
  if (showUnreadOnly) {
    displayedMessages = displayedMessages.filter(msg => msg.unread);
  }


  if (isMounted && displayedMessages.length === 0) {
      return (
          <div className="animate-fade-in bg-background h-full flex flex-col">
              {header}
              {filterPills}
              <div className="flex-grow flex flex-col items-center justify-center text-center p-8 text-muted-foreground">
                <Mail className="w-16 h-16 mb-4 text-muted-foreground" />
                <h2 className="text-xl font-bold text-foreground">Your inbox is empty</h2>
                <p>Messages from buyers and sellers will appear here.</p>
              </div>
          </div>
      );
  }

  displayedMessages.sort((a, b) => {
    if (a.unread && !b.unread) return -1;
    if (!a.unread && b.unread) return 1;
    return 0;
  });
  
  return (
    <div className="animate-fade-in bg-background">
        {header}
        {filterPills}
        
        {isMounted && offerCount > 0 && !showUnreadOnly && activeFilter === 'all' && (
            <div className="px-4 py-3 border-b">
                <Link href="/offers" className="block cursor-pointer">
                    <div className="bg-secondary rounded-lg p-3 flex items-center gap-3 hover:bg-secondary/80">
                        <Copy className="w-6 h-6 text-foreground" />
                        <span className="font-bold flex-grow">Respond to offers</span>
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 bg-destructive rounded-full"></div>
                            <span className="text-destructive font-semibold text-sm">{offerCount} to action</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                </Link>
            </div>
        )}

      <ul>
        {displayedMessages.map((msg) => (
          <MessageItem key={msg.id} msg={msg} />
        ))}
      </ul>
    </div>
  );
}
