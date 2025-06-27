
"use client";

import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, Filter, Ticket, Copy, ChevronRight, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSimulation } from '@/contexts/simulation-context';
import React, { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useGesture } from '@use-gesture/react';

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
        user: { name: 'retro_chic', avatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg', avatarHint: 'woman in blazer' },
        text: 'Sent you a special offer',
        time: '1m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/12561873/2010848166_6a49004a9d8b4b669100096fc0b98556/P0.jpg',
        itemImageHint: 'colorful sneakers'
    },
    {
        id: 102,
        type: 'seller_offer',
        user: { name: 'denim_dreams', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'man with tattoos' },
        text: 'Sent you a special offer',
        time: '2m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517887356_d38434877c9040dc81d411edfa61b967/P6.jpg',
        itemImageHint: 'denim jeans'
    },
    {
        id: 103,
        type: 'seller_offer',
        user: { name: 'style_savvy', avatar: 'https://media-photos.depop.com/b1/5212281/1744849010_eba07686397046b5a755f825d8e8fe4c/U1.jpg', avatarHint: 'woman looking away' },
        text: 'Sent you a special offer',
        time: '5m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2609462785_23662cccfff645899930d6be27ba7985/P6.jpg',
        itemImageHint: 'blue jeans'
    },
    {
        id: 104,
        type: 'seller_offer',
        user: { name: 'retro_gems', avatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg', avatarHint: 'woman portrait' },
        text: 'Sent you a special offer',
        time: '10m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2494047745_7520334f8d25482a8b6ce9b1c0cac190/P6.jpg',
        itemImageHint: 'plain t-shirt'
    },
    {
        id: 105,
        type: 'seller_offer',
        user: { name: 'denim_dude', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'man profile' },
        text: 'Sent you a special offer',
        time: '12m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881282_3ff3f92f8f154cde9381c2d836a5ec38/P6.jpg',
        itemImageHint: 'denim jeans'
    },
    {
        id: 106,
        type: 'seller_offer',
        user: { name: 'molly_mae', avatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg', avatarHint: 'woman model' },
        text: 'Sent you a special offer',
        time: '15m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517960265_bf4b37b69d7b44068f090f05d325c96e/P6.jpg',
        itemImageHint: 'white dress'
    },
    {
        id: 107,
        type: 'seller_offer',
        user: { name: 'vintage_finds', avatar: 'https://media-photos.depop.com/b1/9635983/2423246253_fc384ac79c4f4ae6be6ecc40a4f445df/U1.jpg', avatarHint: 'woman posing' },
        text: 'Sent you a special offer',
        time: '20m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517847698_995d168e81044c6eb734450cbc31e58d/P6.jpg',
        itemImageHint: 'leather jacket'
    },
    {
        id: 108,
        type: 'seller_offer',
        user: { name: '5evak', avatar: 'https://media-photos.depop.com/b0/32924431/1220363660_533d842ddc6d4866ae0956361d9de63e/U1.jpg', avatarHint: 'man profile picture' },
        text: 'Sent you a special offer',
        time: '22m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517917369_a3a37cc0048846feb37b253d3c73bd1f/P6.jpg',
        itemImageHint: 'plain t-shirt'
    },
    {
        id: 109,
        type: 'seller_offer',
        user: { name: 'payne_ella136', avatar: 'https://media-photos.depop.com/b1/280524958/2344797374_64b08a8e14a2414d8d565ac9ab600a13/U1.jpg', avatarHint: 'woman smiling' },
        text: 'Sent you a special offer',
        time: '25m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517970588_2990e88c546d478b89a252ca4b64ef9a/P6.jpg',
        itemImageHint: 'red sneaker'
    },
    {
        id: 110,
        type: 'seller_offer',
        user: { name: 'usretro', avatar: 'https://media-photos.depop.com/b1/5460631/2665916369_b9116adf1a1e49678ea5b99b7c7d2c2e/U1.jpg', avatarHint: 'woman portrait' },
        text: 'Sent you a special offer',
        time: '30m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1608236904_92fc36c58fbf42af9bdb0b4811ee0070/P6.jpg',
        itemImageHint: 'denim jeans'
    },
    {
        id: 111,
        type: 'seller_offer',
        user: { name: 'thriftgod', avatar: 'https://media-photos.depop.com/b1/7925445/2336334378_9728740e32b644a9b4cdaae62f29a69c/U1.jpg', avatarHint: 'dog wearing glasses' },
        text: 'Sent you a special offer',
        time: '32m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1640306973_3f500ed37798476fa5c6b8ed7e37b8e9/P6.jpg',
        itemImageHint: 'patterned t-shirt'
    },
    {
        id: 112,
        type: 'seller_offer',
        user: { name: 'stylequeen', avatar: 'https://media-photos.depop.com/b1/17534857/2411345722_a051d45695fa40cea80a77579dade3ce/U1.jpg', avatarHint: 'woman fashion model' },
        text: 'Sent you a special offer',
        time: '35m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1642259431_a53e9afda2b34a92a492f0534f13a9c2/P6.jpg',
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
        user: { name: 'threads_n_trends', avatar: 'https://media-photos.depop.com/b1/10967746/1527070493_7e17c00e47854b7c86f3b3cc675f41d5/U1.jpg', avatarHint: 'woman looking down' },
        text: 'Hey! Is this still up for grabs?',
        time: '1m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1647148394_914634dae6a64df39941613c662b0221/P6.jpg',
        itemImageHint: 'checkered shirt'
    },
    {
        id: 33,
        type: 'message',
        user: { name: 'archive_au', avatar: 'https://media-photos.depop.com/b0/24488266/873811200_d7f7e631796f49908aba5ca93d202d1c/U1.jpg', avatarHint: 'woman portrait smiling' },
        text: 'Can I see more pictures?',
        time: '2m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1648279966_a8ae8664d42e4222b835335f7551dc57/P6.jpg',
        itemImageHint: 'yellow sneakers'
    },
    {
        id: 34,
        type: 'message',
        user: { name: 'denim_dreams', avatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg', avatarHint: 'man with tattoos' },
        text: 'What are the measurements?',
        time: '3m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/r1/24152143/1911746399_7d43422e79294fee8c268085992fed30/P6.jpg',
        itemImageHint: 'blue jeans flat lay'
    },
    {
        id: 35,
        type: 'message',
        user: { name: 'cozy_corner', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'woman in sweater' },
        text: 'is the price negotiable?',
        time: '4m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2326844087_52db60f4130343a79d5a220005f0fc3c/P6.jpg',
        itemImageHint: 'knitted sweater'
    },
    {
        id: 36,
        type: 'message',
        user: { name: 'sunny_styles', avatar: 'https://media-photos.depop.com/b1/5212281/1744849010_eba07686397046b5a755f825d8e8fe4c/U1.jpg', avatarHint: 'woman in sunglasses' },
        text: 'Hi, would you ship to Canada?',
        time: '5m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/r1/24152143/2433425935_fb23ca7fa9984b2ebb95c299c2a3d7e0/P6.jpg',
        itemImageHint: 'leather handbag'
    },
    {
        id: 27,
        type: 'bought',
        user: { name: 'retrorevival', avatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg', avatarHint: 'man smiling' },
        text: 'You bought this item for $28',
        price: '$28',
        time: '1m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/12561873/2010848166_6a49004a9d8b4b669100096fc0b98556/P0.jpg',
        itemImageHint: 'graphic t-shirt'
    },
    {
        id: 28,
        type: 'bought',
        user: { name: 'urbanthreads', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'woman model' },
        text: 'You bought this item for $65',
        price: '$65',
        time: '2m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517887356_d38434877c9040dc81d411edfa61b967/P6.jpg',
        itemImageHint: 'colorful sneakers'
    },
    {
        id: 29,
        type: 'bought',
        user: { name: 'stylesource', avatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg', avatarHint: 'woman smiling' },
        text: 'You bought this item for $45',
        price: '$45',
        time: '3m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2609462785_23662cccfff645899930d6be27ba7985/P6.jpg',
        itemImageHint: 'denim shorts'
    },
    {
        id: 30,
        type: 'bought',
        user: { name: 'chicfinds', avatar: 'https://media-photos.depop.com/b1/9635983/2423246253_fc384ac79c4f4ae6be6ecc40a4f445df/U1.jpg', avatarHint: 'woman portrait' },
        text: 'You bought this item for $120',
        price: '$120',
        time: '4m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2494047745_7520334f8d25482a8b6ce9b1c0cac190/P6.jpg',
        itemImageHint: 'leather handbag'
    },
    {
        id: 31,
        type: 'bought',
        user: { name: 'nextup', avatar: 'https://media-photos.depop.com/b0/32924431/1220363660_533d842ddc6d4866ae0956361d9de63e/U1.jpg', avatarHint: 'man smiling' },
        text: 'You bought this item for $32',
        price: '$32',
        time: '5m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881282_3ff3f92f8f154cde9381c2d836a5ec38/P6.jpg',
        itemImageHint: 'grey tracksuit'
    },
    {
        id: 13,
        type: 'buyer_offer',
        user: {
          name: '5evak',
          avatar: 'https://media-photos.depop.com/b1/280524958/2344797374_64b08a8e14a2414d8d565ac9ab600a13/U1.jpg',
          avatarHint: 'man profile'
        },
        text: 'Offer received',
        price: '$820.00',
        time: '10m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517960265_bf4b37b69d7b44068f090f05d325c96e/P6.jpg',
        itemImageHint: 'white t-shirt',
    },
    {
        id: 14,
        type: 'buyer_offer',
        user: {
          name: 'payne_ella136',
          avatar: 'https://media-photos.depop.com/b1/5460631/2665916369_b9116adf1a1e49678ea5b99b7c7d2c2e/U1.jpg',
          avatarHint: 'woman smiling'
        },
        text: 'Offer received',
        price: '$820.00',
        time: '15m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517847698_995d168e81044c6eb734450cbc31e58d/P6.jpg',
        itemImageHint: 'red sneaker',
    },
    {
        id: 15,
        type: 'buyer_offer',
        user: {
          name: 'usretro',
          avatar: 'https://media-photos.depop.com/b1/7925445/2336334378_9728740e32b644a9b4cdaae62f29a69c/U1.jpg',
          avatarHint: 'woman portrait'
        },
        text: 'Offer received',
        price: '$820.00',
        time: '25m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517917369_a3a37cc0048846feb37b253d3c73bd1f/P6.jpg',
        itemImageHint: 'denim jeans',
    },
    {
        id: 16,
        type: 'buyer_offer',
        user: {
          name: 'thriftgod',
          avatar: 'https://media-photos.depop.com/b1/17534857/2411345722_a051d45695fa40cea80a77579dade3ce/U1.jpg',
          avatarHint: 'dog glasses'
        },
        text: 'Offer received',
        price: '$55.00',
        time: '30m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517970588_2990e88c546d478b89a252ca4b64ef9a/P6.jpg',
        itemImageHint: 'patterned t-shirt',
    },
    {
        id: 17,
        type: 'buyer_offer',
        user: {
          name: 'stylequeen',
          avatar: 'https://media-photos.depop.com/b1/10967746/1527070493_7e17c00e47854b7c86f3b3cc675f41d5/U1.jpg',
          avatarHint: 'woman fashion model'
        },
        text: 'Offer received',
        price: '$95.00',
        time: '35m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1608236904_92fc36c58fbf42af9bdb0b4811ee0070/P6.jpg',
        itemImageHint: 'brown jacket',
    },
    {
        id: 2,
        type: 'sold',
        user: { name: 'buyer', avatar: 'https://media-photos.depop.com/b0/24488266/873811200_d7f7e631796f49908aba5ca93d202d1c/U1.jpg', avatarHint: 'woman smiling' },
        text: 'You sold this item for £50',
        price: '£50',
        time: '20m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1640306973_3f500ed37798476fa5c6b8ed7e37b8e9/P6.jpg',
        itemImageHint: 'black coat'
    },
    {
        id: 18,
        type: 'sold',
        user: { name: 'fashionista', avatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg', avatarHint: 'woman posing' },
        text: 'You sold this item for $10',
        price: '$10',
        time: '1h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1642259431_a53e9afda2b34a92a492f0534f13a9c2/P6.jpg',
        itemImageHint: 'plain t-shirt',
    },
    {
        id: 19,
        type: 'sold',
        user: { name: 'sneakerhead', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'woman portrait' },
        text: 'You sold this item for $85',
        price: '$85',
        time: '2h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1647148394_914634dae6a64df39941613c662b0221/P6.jpg',
        itemImageHint: 'red sneaker'
    },
    {
        id: 20,
        type: 'sold',
        user: { name: 'vintagevibes', avatar: 'https://media-photos.depop.com/b1/5212281/1744849010_eba07686397046b5a755f825d8e8fe4c/U1.jpg', avatarHint: 'dog glasses' },
        text: 'You sold this item for $45',
        price: '$45',
        time: '3h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1648279966_a8ae8664d42e4222b835335f7551dc57/P6.jpg',
        itemImageHint: 'denim jacket'
    },
    {
        id: 21,
        type: 'sold',
        user: { name: 'dresslover', avatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg', avatarHint: 'woman fashion model' },
        text: 'You sold this item for $30',
        price: '$30',
        time: '4h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/r1/24152143/1911746399_7d43422e79294fee8c268085992fed30/P6.jpg',
        itemImageHint: 'summer dress'
    },
    {
        id: 6,
        type: 'message',
        user: { name: 'VintageFinds', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'woman posing' },
        text: 'Is this still available?',
        time: '5h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2326844087_52db60f4130343a79d5a220005f0fc3c/P6.jpg',
        itemImageHint: 'leather jacket'
    },
    {
        id: 7,
        type: 'message',
        user: { name: 'RetroGems', avatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg', avatarHint: 'woman portrait' },
        text: 'Can you do a bundle deal?',
        time: '6h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/r1/24152143/2433425935_fb23ca7fa9984b2ebb95c299c2a3d7e0/P6.jpg',
        itemImageHint: 'plain t-shirt'
    },
    {
        id: 8,
        type: 'message',
        user: { name: 'StyleSavvy', avatar: 'https://media-photos.depop.com/b1/9635983/2423246253_fc384ac79c4f4ae6be6ecc40a4f445df/U1.jpg', avatarHint: 'woman looking away' },
        text: 'What are the measurements?',
        time: '7h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/12561873/2010848166_6a49004a9d8b4b669100096fc0b98556/P0.jpg',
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
        user: { name: 'DenimDude', avatar: 'https://media-photos.depop.com/b0/32924431/1220363660_533d842ddc6d4866ae0956361d9de63e/U1.jpg', avatarHint: 'man profile' },
        text: "Hey! What's the waist measurement on those jeans?",
        time: '3h ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517887356_d38434877c9040dc81d411edfa61b967/P6.jpg',
        itemImageHint: 'denim jeans'
    },
    {
        id: 5,
        type: 'outgoing_read',
        user: { name: 'molly mae', avatar: 'https://media-photos.depop.com/b1/280524958/2344797374_64b08a8e14a2414d8d565ac9ab600a13/U1.jpg', avatarHint: 'woman model' },
        text: 'You: Hi! Is this dress still available?',
        time: '4h ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2609462785_23662cccfff645899930d6be27ba7985/P6.jpg',
        itemImageHint: 'white dress'
    },
    {
        id: 10,
        type: 'bought',
        user: { name: 'seller3', avatar: 'https://media-photos.depop.com/b1/5460631/2665916369_b9116adf1a1e49678ea5b99b7c7d2c2e/U1.jpg', avatarHint: 'man portrait' },
        text: 'You bought this item for £42',
        price: '£42',
        time: '2d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2494047745_7520334f8d25482a8b6ce9b1c0cac190/P6.jpg',
        itemImageHint: 'red sneaker'
    },
    {
        id: 11,
        type: 'bought',
        user: { name: 'seller4', avatar: 'https://media-photos.depop.com/b1/7925445/2336334378_9728740e32b644a9b4cdaae62f29a69c/U1.jpg', avatarHint: 'woman smiling' },
        text: 'You bought this item for £15',
        price: '£15',
        time: '2d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881282_3ff3f92f8f154cde9381c2d836a5ec38/P6.jpg',
        itemImageHint: 'striped shirt'
    },
    {
        id: 12,
        type: 'bought',
        user: { name: 'seller5', avatar: 'https://media-photos.depop.com/b1/17534857/2411345722_a051d45695fa40cea80a77579dade3ce/U1.jpg', avatarHint: 'man beanie' },
        text: 'You bought this item for £90',
        price: '£90',
        time: '3d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517960265_bf4b37b69d7b44068f090f05d325c96e/P6.jpg',
        itemImageHint: 'handbag'
    },
    {
        id: 37,
        type: 'message',
        user: { name: 'ThriftThreads', avatar: 'https://media-photos.depop.com/b1/10967746/1527070493_7e17c00e47854b7c86f3b3cc675f41d5/U1.jpg', avatarHint: 'woman yellow sweater' },
        text: 'Can I get a discount for a bundle?',
        time: '4d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517847698_995d168e81044c6eb734450cbc31e58d/P6.jpg',
        itemImageHint: 'woman t-shirt'
    },
    {
        id: 38,
        type: 'outgoing_read',
        user: { name: 'grailed_gemz', avatar: 'https://media-photos.depop.com/b0/24488266/873811200_d7f7e631796f49908aba5ca93d202d1c/U1.jpg', avatarHint: 'man white t-shirt' },
        text: 'You: Yep, still available!',
        time: '4d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517917369_a3a37cc0048846feb37b253d3c73bd1f/P6.jpg',
        itemImageHint: 'orange sneakers'
    },
    {
        id: 39,
        type: 'bought',
        user: { name: 'seller6', avatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg', avatarHint: 'man portrait' },
        text: 'You bought this item for £25',
        price: '£25',
        time: '5d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517970588_2990e88c546d478b89a252ca4b64ef9a/P6.jpg',
        itemImageHint: 'hoodie'
    },
    {
        id: 40,
        type: 'message',
        user: { name: 'VintageVogue', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'woman red hat' },
        text: 'Do you have this in another size?',
        time: '5d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1608236904_92fc36c58fbf42af9bdb0b4811ee0070/P6.jpg',
        itemImageHint: 'plaid skirt'
    },
    {
        id: 41,
        type: 'sold',
        user: { name: 'past_buyer_6', avatar: 'https://media-photos.depop.com/b1/5212281/1744849010_eba07686397046b5a755f825d8e8fe4c/U1.jpg', avatarHint: 'woman portrait' },
        text: 'You sold this item for $42',
        price: '$42',
        time: '5d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1640306973_3f500ed37798476fa5c6b8ed7e37b8e9/P6.jpg',
        itemImageHint: 'fashionable woman'
    },
    {
        id: 42,
        type: 'message',
        user: { name: '90s_Nostalgia', avatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg', avatarHint: 'woman bangs' },
        text: 'Could you post a picture of the back?',
        time: '6d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1642259431_a53e9afda2b34a92a492f0534f13a9c2/P6.jpg',
        itemImageHint: 'hat'
    },
    {
        id: 43,
        type: 'outgoing_read',
        user: { name: 'style_hunter', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'man beard' },
        text: 'You: Sorry, it just sold!',
        time: '6d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1647148394_914634dae6a64df39941613c662b0221/P6.jpg',
        itemImageHint: 'leather shoes'
    },
    {
        id: 44,
        type: 'bought',
        user: { name: 'seller7', avatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg', avatarHint: 'woman smiling' },
        text: 'You bought this item for £78',
        price: '£78',
        time: '1w ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/1648279966_a8ae8664d42e4222b835335f7551dc57/P6.jpg',
        itemImageHint: 'winter coat'
    },
    {
        id: 22,
        type: 'sold',
        user: { name: 'past_buyer_1', avatar: 'https://media-photos.depop.com/b1/9635983/2423246253_fc384ac79c4f4ae6be6ecc40a4f445df/U1.jpg', avatarHint: 'woman portrait' },
        text: 'You sold this item for $35',
        price: '$35',
        time: '1w ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/r1/24152143/1911746399_7d43422e79294fee8c268085992fed30/P6.jpg',
        itemImageHint: 'nature t-shirt'
    },
    {
        id: 23,
        type: 'sold',
        user: { name: 'past_buyer_2', avatar: 'https://media-photos.depop.com/b0/32924431/1220363660_533d842ddc6d4866ae0956361d9de63e/U1.jpg', avatarHint: 'man smiling' },
        text: 'You sold this item for $18',
        price: '$18',
        time: '1w ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2326844087_52db60f4130343a79d5a220005f0fc3c/P6.jpg',
        itemImageHint: 'fedora hat'
    },
    {
        id: 24,
        type: 'sold',
        user: { name: 'past_buyer_3', avatar: 'https://media-photos.depop.com/b1/280524958/2344797374_64b08a8e14a2414d8d565ac9ab600a13/U1.jpg', avatarHint: 'woman smiling' },
        text: 'You sold this item for $22',
        price: '$22',
        time: '2w ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/r1/24152143/2433425935_fb23ca7fa9984b2ebb95c299c2a3d7e0/P6.jpg',
        itemImageHint: 'denim shorts'
    },
    {
        id: 25,
        type: 'sold',
        user: { name: 'past_buyer_4', avatar: 'https://media-photos.depop.com/b1/5460631/2665916369_b9116adf1a1e49678ea5b99b7c7d2c2e/U1.jpg', avatarHint: 'woman model' },
        text: 'You sold this item for $30',
        price: '$30',
        time: '2w ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/12561873/2010848166_6a49004a9d8b4b669100096fc0b98556/P0.jpg',
        itemImageHint: 'flowy blouse'
    },
    {
        id: 26,
        type: 'sold',
        user: { name: 'past_buyer_5', avatar: 'https://media-photos.depop.com/b1/7925445/2336334378_9728740e32b644a9b4cdaae62f29a69c/U1.jpg', avatarHint: 'woman posing' },
        text: 'You sold this item for $60',
        price: '$60',
        time: '3w ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517887356_d38434877c9040dc81d411edfa61b967/P6.jpg',
        itemImageHint: 'ankle boots'
    }
];

type FilterType = 'all' | 'selling_offers' | 'to_ship' | 'account';

const MessageItem = ({ msg, onSwipeRight, onSwipeLeft, closeSwipe }: { msg: Message; onSwipeRight: () => void; onSwipeLeft: () => void; closeSwipe: () => void }) => {
    const router = useRouter();
    const itemRef = useRef<HTMLLIElement>(null);

    useGesture(
        {
            onDrag: ({ down, movement: [mx] }) => {
                if (itemRef.current) {
                    if (mx > 0) { // Swiping right
                        itemRef.current.style.transform = `translateX(${down ? mx : 0}px)`;
                        if (mx > 100 && down) onSwipeRight();
                    } else { // Swiping left
                        itemRef.current.style.transform = `translateX(${down ? mx : 0}px)`;
                        if (mx < -100 && down) onSwipeLeft();
                    }
                }
            },
            onDragEnd: () => {
                if (itemRef.current) {
                    itemRef.current.style.transform = 'translateX(0px)';
                }
            },
        },
        { target: itemRef, eventOptions: { passive: true }, drag: { axis: 'x', filterTaps: true, threshold: 20 } }
    );
    
    const renderContent = () => {
        switch (msg.type) {
            case 'bought':
                return <p className={cn("text-sm text-foreground truncate", msg.unread && "font-bold")}>👛 {msg.text}</p>;
            case 'sold':
                return <p className={cn("text-sm text-foreground truncate", msg.unread && "font-bold")}>🎉 {msg.text}</p>;
            case 'buyer_offer':
                return <p className="text-sm font-semibold flex items-center gap-1.5"><span>💰</span><span>{msg.text}: {msg.price}</span></p>;
            case 'seller_offer':
                return <p className="text-sm font-semibold flex items-center gap-1.5"><Ticket className="w-4 h-4" /><span>{msg.text}</span></p>;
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
        <li className="relative bg-background" ref={itemRef} style={{ touchAction: 'pan-y', transition: 'transform 0.3s ease' }}>
            <div onClick={() => router.push(`/chat/${msg.id}`)} className="px-4 py-3 flex items-center gap-4 hover:bg-accent cursor-pointer transition-colors border-b bg-background z-10 relative">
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
        </li>
    );
};


export default function TestingTab() {
  const router = useRouter();
  const { offerCount, saleCount, purchaseCount, messageCount, depopMessageCount, likeCount, userType, sellerOfferCount } = useSimulation();
  const [isMounted, setIsMounted] = React.useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [swipedMessageId, setSwipedMessageId] = useState<number | null>(null);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const hasUnreadNotifications = isMounted && (likeCount > 0 || saleCount > 0);

  const filters: { label: string; value: string; href?: string }[] = [
    { label: "All", value: "all" },
    { label: "Selling offers", value: "selling_offers_link", href: "/offers" },
    { label: "To ship", value: "to_ship" },
    { label: "Account", value: "account" },
    { label: "Special offers", value: "selling_offers" },
  ];

  const header = (
    <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 border-b">
      <div className="px-4 py-2 flex justify-between items-center">
          <div className="w-20"></div> {/* Spacer */}
          <h1 className="text-xl font-bold text-center">Inbox</h1>
          <div className="flex items-center gap-0 w-20 justify-end">
              <Button variant={activeFilter !== 'all' ? "secondary" : "ghost"} size="icon" className="h-9 w-9" onClick={() => setActiveFilter(activeFilter === 'all' ? 'to_ship' : 'all')}>
                  <Filter className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="icon" className="relative h-9 w-9" onClick={() => router.push('/notifications')}>
                  <Bell className="w-6 h-6" />
                  {hasUnreadNotifications && (
                      <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-red-500 ring-1 ring-background"></div>
                  )}
              </Button>
          </div>
      </div>
      <div className="px-4 pb-2 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
        <div className="flex gap-2">
            {filters.map(filter => {
                if (filter.href) {
                    return (
                        <Button key={filter.value} variant={'outline'} size="sm" className="rounded-full snap-start flex-shrink-0" asChild>
                           <Link href={filter.href}>{filter.label}</Link>
                        </Button>
                    );
                }
                return (
                    <Button key={filter.value} variant={activeFilter === filter.value ? 'default' : 'outline'} size="sm" onClick={() => setActiveFilter(filter.value as FilterType)} className="rounded-full snap-start flex-shrink-0">
                        {filter.label}
                    </Button>
                );
            })}
        </div>
      </div>
    </header>
  );

  const allBuyerOffers = messages.filter(msg => msg.type === 'buyer_offer');
  const allSellerOffers = messages.filter(msg => msg.type === 'seller_offer');
  const allSimulatedSold = messages.filter(msg => msg.type === 'sold' && msg.unread);
  const allSimulatedBought = messages.filter(msg => msg.type === 'bought' && msg.unread);
  const allSimulatedMessages = messages.filter(msg => msg.type === 'message' && msg.unread);
  const allDepopMessages = messages.filter(msg => msg.type === 'depop_message' && msg.unread);

  let displayedMessages = messages.filter(msg => {
    // For HVS, show static (already read) messages. For beginners, don't.
    if (!msg.unread) {
      return activeFilter === 'all' && userType === 'hvs';
    }

    // Don't show any unread (simulated) messages on server/first render
    if (!isMounted) {
      return false;
    }

    // Determine if the message should be shown based on the active filter
    const filterMap: Record<FilterType, { type: MessageType, count: number, data: Message[] } | null> = {
      all: null,
      selling_offers: { type: 'seller_offer', count: sellerOfferCount, data: allSellerOffers },
      to_ship: { type: 'sold', count: saleCount, data: allSimulatedSold },
      account: { type: 'depop_message', count: depopMessageCount, data: allDepopMessages },
    };

    if (activeFilter !== 'all') {
      const filterConfig = filterMap[activeFilter];
      if (filterConfig && msg.type === filterConfig.type) {
        const index = filterConfig.data.findIndex(o => o.id === msg.id);
        return index < filterConfig.count;
      }
      return false;
    }
    
    // Default 'all' filter logic
    if (msg.type === 'buyer_offer') {
      const index = allBuyerOffers.findIndex(o => o.id === msg.id);
      return index < offerCount;
    }
    if (msg.type === 'seller_offer') {
        const index = allSellerOffers.findIndex(o => o.id === msg.id);
        return index < sellerOfferCount;
    }
    if (msg.type === 'sold' && msg.unread) {
      const index = allSimulatedSold.findIndex(s => s.id === msg.id);
      return index < saleCount;
    }
    if (msg.type === 'bought' && msg.unread) {
      const index = allSimulatedBought.findIndex(b => b.id === msg.id);
      return index < purchaseCount;
    }
    if (msg.type === 'message' && msg.unread) {
      const index = allSimulatedMessages.findIndex(m => m.id === msg.id);
      return index < messageCount;
    }
    if (msg.type === 'depop_message' && msg.unread) {
        const index = allDepopMessages.findIndex(m => m.id === msg.id);
        return index < depopMessageCount;
    }

    // This logic handles showing all unread for beginner.
    if(userType === 'beginner'){
        return msg.unread;
    }


    // Hide any other unread messages by default
    return false;
  });
  
  if (isMounted && displayedMessages.length === 0) {
      return (
          <div className="animate-fade-in bg-background h-full flex flex-col">
              {header}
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

  const handleSwipe = (id: number) => {
    setSwipedMessageId(swipedMessageId === id ? null : id);
  };
  
  return (
    <div className="animate-fade-in bg-background">
        {header}
        
      <ul className="relative overflow-x-hidden">
        {displayedMessages.map((msg) => {
          const isSwiped = swipedMessageId === msg.id;
          return (
            <div key={msg.id} className="relative">
              {msg.type === 'buyer_offer' && (
                <div className="absolute inset-y-0 right-0 flex items-center justify-end bg-blue-500 text-white" style={{ width: isSwiped ? '180px' : '0', transition: 'width 0.3s ease' }}>
                    <Button variant="ghost" className="h-full w-[60px] rounded-none bg-green-500 hover:bg-green-600" onClick={() => {}}>Accept</Button>
                    <Button variant="ghost" className="h-full w-[60px] rounded-none bg-yellow-500 hover:bg-yellow-600" onClick={() => {}}>Counter</Button>
                    <Button variant="ghost" className="h-full w-[60px] rounded-none bg-red-500 hover:bg-red-600" onClick={() => {}}>Decline</Button>
                </div>
              )}
              <MessageItem
                  msg={msg}
                  onSwipeRight={() => msg.type === 'buyer_offer' && handleSwipe(msg.id)}
                  onSwipeLeft={() => msg.type === 'buyer_offer' && handleSwipe(msg.id)}
                  closeSwipe={() => setSwipedMessageId(null)}
              />
            </div>
          )
        })}
      </ul>
    </div>
  );
}

    