
"use client";

import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, SlidersHorizontal, Ticket, Copy, ChevronRight, Mail, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSimulation } from '@/contexts/simulation-context';
import React from 'react';
import { cn } from '@/lib/utils';

const CheckCircle = ({ className }: { className?: string }) => (
    <div className={`relative ${className}`}>
        <div className="w-full h-full rounded-full bg-[#3D37BD]"></div>
        <Check className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 text-white" />
    </div>
);

type MessageType = 'buyer_offer' | 'seller_offer' | 'message' | 'depop_message' | 'special_offer' | 'dismissed_offer' | 'bought' | 'sold' | 'outgoing_read';

interface Message {
  id: number;
  type: MessageType;
  user: {
    name: string;
    avatar: string;
    avatarHint: string;
    verified?: boolean;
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
        text: 'You received an offer',
        price: '$45.00',
        time: '1m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg',
        itemImageHint: 'colorful sneakers'
    },
    {
        id: 102,
        type: 'seller_offer',
        user: { name: 'denim_dreams', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'man with tattoos' },
        text: 'You received an offer',
        price: '$38.00',
        time: '2m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
        itemImageHint: 'graphic t-shirt'
    },
    {
        id: 103,
        type: 'seller_offer',
        user: { name: 'style_savvy', avatar: 'https://media-photos.depop.com/b1/5212281/1744849010_eba07686397046b5a755f825d8e8fe4c/U1.jpg', avatarHint: 'woman looking away' },
        text: 'You received an offer',
        price: '$22.00',
        time: '5m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
        itemImageHint: 'blue jeans'
    },
    {
        id: 104,
        type: 'seller_offer',
        user: { name: 'retro_gems', avatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg', avatarHint: 'woman portrait' },
        text: 'You received an offer',
        price: '$8.00',
        time: '10m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg',
        itemImageHint: 'plain t-shirt'
    },
    {
        id: 105,
        type: 'seller_offer',
        user: { name: 'denim_dude', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'man profile' },
        text: 'You received an offer',
        price: '$35.00',
        time: '12m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
        itemImageHint: 'denim jeans'
    },
    {
        id: 106,
        type: 'seller_offer',
        user: { name: 'molly_mae', avatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg', avatarHint: 'woman model' },
        text: 'You received an offer',
        price: '$20.00',
        time: '15m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg',
        itemImageHint: 'white dress'
    },
    {
        id: 107,
        type: 'seller_offer',
        user: { name: 'vintage_finds', avatar: 'https://media-photos.depop.com/b1/9635983/2423246253_fc384ac79c4f4ae6be6ecc40a4f445df/U1.jpg', avatarHint: 'woman posing' },
        text: 'You received an offer',
        price: '$70.00',
        time: '20m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg',
        itemImageHint: 'leather jacket'
    },
    {
        id: 108,
        type: 'seller_offer',
        user: { name: '5evak', avatar: 'https://media-photos.depop.com/b0/32924431/1220363660_533d842ddc6d4866ae0956361d9de63e/U1.jpg', avatarHint: 'man profile picture' },
        text: 'You received an offer',
        price: '$900.00',
        time: '22m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg',
        itemImageHint: 'plain t-shirt'
    },
    {
        id: 109,
        type: 'seller_offer',
        user: { name: 'payne_ella136', avatar: 'https://media-photos.depop.com/b1/280524958/2344797374_64b08a8e14a2414d8d565ac9ab600a13/U1.jpg', avatarHint: 'woman smiling' },
        text: 'You received an offer',
        price: '$950.00',
        time: '25m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg',
        itemImageHint: 'red sneaker'
    },
    {
        id: 110,
        type: 'seller_offer',
        user: { name: 'usretro', avatar: 'https://media-photos.depop.com/b1/5460631/2665916369_b9116adf1a1e49678ea5b99b7c7d2c2e/U1.jpg', avatarHint: 'woman portrait' },
        text: 'You received an offer',
        price: '$920.00',
        time: '30m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
        itemImageHint: 'denim jeans'
    },
    {
        id: 111,
        type: 'seller_offer',
        user: { name: 'thriftgod', avatar: 'https://media-photos.depop.com/b1/7925445/2336334378_9728740e32b644a9b4cdaae62f29a69c/U1.jpg', avatarHint: 'dog wearing glasses' },
        text: 'You received an offer',
        price: '$60.00',
        time: '32m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
        itemImageHint: 'patterned t-shirt'
    },
    {
        id: 112,
        type: 'seller_offer',
        user: { name: 'stylequeen', avatar: 'https://media-photos.depop.com/b1/17534857/2411345722_a051d45695fa40cea80a77579dade3ce/U1.jpg', avatarHint: 'woman fashion model' },
        text: 'You received an offer',
        price: '$100.00',
        time: '35m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517960263_c42bd9a23d26425fba401f50ad3a9d9e/P0.jpg',
        itemImageHint: 'brown jacket'
    },
    {
        id: 46,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg', avatarHint: 'Depop logo' },
        text: 'Your payout is on the way!',
        time: '1m ago',
        unread: true,
    },
    {
        id: 47,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg', avatarHint: 'Depop logo' },
        text: 'Action required: Please verify your identity.',
        time: '2m ago',
        unread: true,
    },
    {
        id: 48,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg', avatarHint: 'Depop logo' },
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg',
        itemImageHint: 'checkered shirt'
    },
    {
        id: 33,
        type: 'message',
        user: { name: 'archive_au', avatar: 'https://media-photos.depop.com/b0/24488266/873811200_d7f7e631796f49908aba5ca93d202d1c/U1.jpg', avatarHint: 'woman portrait smiling' },
        text: 'Can I see more pictures?',
        time: '2m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg',
        itemImageHint: 'yellow sneakers'
    },
    {
        id: 34,
        type: 'message',
        user: { name: 'denim_dreams', avatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg', avatarHint: 'man with tattoos' },
        text: 'What are the measurements?',
        time: '3m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
        itemImageHint: 'blue jeans flat lay'
    },
    {
        id: 35,
        type: 'message',
        user: { name: 'cozy_corner', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'woman in sweater' },
        text: 'is the price negotiable?',
        time: '4m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2333051779_62165bd3e6354363baeac7479edd55d7/P0.jpg',
        itemImageHint: 'knitted sweater'
    },
    {
        id: 36,
        type: 'message',
        user: { name: 'sunny_styles', avatar: 'https://media-photos.depop.com/b1/5212281/1744849010_eba07686397046b5a755f825d8e8fe4c/U1.jpg', avatarHint: 'woman in sunglasses' },
        text: 'Hi, would you ship to Canada?',
        time: '5m ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24488266/2751195471_5e55028ca57f49c48cf18a1ed9db97ee/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517960263_c42bd9a23d26425fba401f50ad3a9d9e/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517844097_309e3752e39a4ffda37c5ac7222542a9/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg',
        itemImageHint: 'summer dress'
    },
    {
        id: 6,
        type: 'message',
        user: { name: 'VintageFinds', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'woman posing' },
        text: 'Is this still available?',
        time: '5h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg',
        itemImageHint: 'leather jacket'
    },
    {
        id: 7,
        type: 'message',
        user: { name: 'RetroGems', avatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg', avatarHint: 'woman portrait' },
        text: 'Can you do a bundle deal?',
        time: '6h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg',
        itemImageHint: 'plain t-shirt'
    },
    {
        id: 8,
        type: 'message',
        user: { name: 'StyleSavvy', avatar: 'https://media-photos.depop.com/b1/9635983/2423246253_fc384ac79c4f4ae6be6ecc40a4f445df/U1.jpg', avatarHint: 'woman looking away' },
        text: 'What are the measurements?',
        time: '7h ago',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
        itemImageHint: 'blue jeans'
    },
    // Static messages
    {
        id: 3,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg', avatarHint: 'Depop logo' },
        text: 'Important update: Our selling fees are changing.',
        time: '1h ago',
        unread: false,
    },
    {
        id: 45,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg', avatarHint: 'Depop logo' },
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
        itemImageHint: 'denim jeans'
    },
    {
        id: 5,
        type: 'outgoing_read',
        user: { name: 'molly mae', avatar: 'https://media-photos.depop.com/b1/280524958/2344797374_64b08a8e14a2414d8d565ac9ab600a13/U1.jpg', avatarHint: 'woman model' },
        text: 'You: Hi! Is this dress still available?',
        time: '4h ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2333051779_62165bd3e6354363baeac7479edd55d7/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg',
        itemImageHint: 'handbag'
    },
    {
        id: 37,
        type: 'message',
        user: { name: 'ThriftThreads', avatar: 'https://media-photos.depop.com/b1/10967746/1527070493_7e17c00e47854b7c86f3b3cc675f41d5/U1.jpg', avatarHint: 'woman yellow sweater' },
        text: 'Can I get a discount for a bundle?',
        time: '4d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
        itemImageHint: 'woman t-shirt'
    },
    {
        id: 38,
        type: 'outgoing_read',
        user: { name: 'grailed_gemz', avatar: 'https://media-photos.depop.com/b0/24488266/873811200_d7f7e631796f49908aba5ca93d202d1c/U1.jpg', avatarHint: 'man white t-shirt' },
        text: 'You: Yep, still available!',
        time: '4d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg',
        itemImageHint: 'hoodie'
    },
    {
        id: 40,
        type: 'message',
        user: { name: 'VintageVogue', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'woman red hat' },
        text: 'Do you have this in another size?',
        time: '5d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517825966_25f10079228047efab9d121a500acbe8/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg',
        itemImageHint: 'fashionable woman'
    },
    {
        id: 42,
        type: 'message',
        user: { name: '90s_Nostalgia', avatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg', avatarHint: 'woman bangs' },
        text: 'Could you post a picture of the back?',
        time: '6d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/r1/24152143/2433415968_9a75e370671e4428b6d15ba8f1b0c49f/P0.jpg',
        itemImageHint: 'hat'
    },
    {
        id: 43,
        type: 'outgoing_read',
        user: { name: 'style_hunter', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'man beard' },
        text: 'You: Sorry, it just sold!',
        time: '6d ago',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517844097_309e3752e39a4ffda37c5ac7222542a9/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/r1/24152143/2433415968_9a75e370671e4428b6d15ba8f1b0c49f/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24488266/2751195471_5e55028ca57f49c48cf18a1ed9db97ee/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2333051779_62165bd3e6354363baeac7479edd55d7/P0.jpg',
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
        itemImage: 'https://media-photos.depop.com/b1/24152143/2494050065_05abde56c2994481a811361215d56fdf/P0.jpg',
        itemImageHint: 'ankle boots'
    }
];


const MessageItem = ({ msg }: { msg: Message }) => {
    const router = useRouter();
    const isUnread = msg.unread;

    const renderContent = () => {
        switch (msg.type) {
            case 'bought':
                return <p className={cn("truncate text-xs text-[#262626]", isUnread ? "font-bold" : "font-normal")}>👛 {msg.text}</p>;
            case 'sold':
                return <p className={cn("truncate text-xs text-[#262626]", isUnread ? "font-bold" : "font-normal")}>🎉 {msg.text}</p>;
            case 'buyer_offer':
                return <p className={cn("flex items-center gap-1.5 text-xs text-[#262626]", isUnread ? "font-bold" : "font-normal")}><span>💰</span><span>{msg.text}: {msg.price}</span></p>;
            case 'seller_offer':
                return <p className={cn("flex items-center gap-1.5 text-xs text-[#262626]", isUnread ? "font-bold" : "font-normal")}><Ticket className="h-4 w-4" /><span>Sent you a special offer</span></p>;
            case 'outgoing_read':
                return (
                    <div className="flex items-center gap-1.5">
                        <CheckCheck className="h-4 w-4 text-[#262626]" />
                        <p className="truncate text-xs text-[#262626] font-normal">{msg.text}</p>
                    </div>
                );
            case 'message':
            case 'depop_message':
            case 'special_offer':
            case 'dismissed_offer':
            default:
                return <p className={cn("text-xs text-[#262626] truncate", isUnread ? "font-bold" : "font-normal")}>{msg.text}</p>;
        }
    };
    
    const renderLeftImage = () => {
        if (msg.itemImage) {
            return (
                <div className="relative w-16 h-16 flex-shrink-0">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-muted border">
                        <Image src={msg.itemImage} alt={msg.itemImageHint || 'Item'} data-ai-hint={msg.itemImageHint || ''} width={64} height={64} className="object-cover w-full h-full" />
                    </div>
                </div>
            );
        }
        return (
            <div className="relative">
                <Avatar className="h-16 w-16 border flex-shrink-0">
                    <AvatarImage src={msg.user.avatar} alt={msg.user.avatarHint} data-ai-hint={msg.user.avatarHint} />
                    <AvatarFallback>{msg.user.name.substring(0, 1).toUpperCase()}</AvatarFallback>
                </Avatar>
                {msg.user.verified && (
                  <div className="absolute -bottom-1 -right-1">
                      <CheckCircle className="w-4 h-4" />
                  </div>
                )}
            </div>
        );
    }

    return (
        <li onClick={() => router.push(`/chat/${msg.id}`)} className={cn("px-4 py-3 flex items-center gap-4 cursor-pointer transition-colors border-b", "bg-white")}>
            {renderLeftImage()}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                    {isUnread && <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0"></div>}
                    <p className={cn("truncate text-xs text-[#262626]", isUnread ? "font-bold" : "font-normal")}>{msg.user.name}</p>
                </div>
                {renderContent()}
                <p className="text-xs font-normal text-[#747474] mt-0.5">{msg.time}</p>
            </div>
        </li>
    );
};


export default function InboxTab() {
  const router = useRouter();
  const { offerCount, saleCount, purchaseCount, messageCount, depopMessageCount, likeCount, userType, sellerOfferCount } = useSimulation();
  const [isMounted, setIsMounted] = React.useState(false);
  const [showUnreadOnly, setShowUnreadOnly] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const hasUnreadNotifications = isMounted && (likeCount > 0 || saleCount > 0);
  
  const header = (
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-between border-b">
          <div className="w-1/3"></div>
          <div className="w-1/3 text-center">
            <h1 className="text-base font-normal text-[#262626]">Inbox</h1>
          </div>
          <div className="w-1/3 flex items-center gap-0 justify-end">
              <Button variant={showUnreadOnly ? "secondary" : "ghost"} size="icon" className="h-9 w-9 text-[#262626]" onClick={() => setShowUnreadOnly(!showUnreadOnly)}>
                  <SlidersHorizontal className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="icon" className="relative h-9 w-9 text-[#262626]" onClick={() => router.push('/notifications')}>
                  <Bell className="w-6 h-6" />
                  {hasUnreadNotifications && (
                      <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-red-500 ring-1 ring-background"></div>
                  )}
              </Button>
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
      return userType === 'hvs';
    }

    // Don't show any unread (simulated) messages on server/first render
    if (!isMounted) {
      return false;
    }

    // Show simulated messages based on their type and the simulation count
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
  
  if (showUnreadOnly) {
    displayedMessages = displayedMessages.filter(msg => msg.unread);
  }

  if (isMounted && displayedMessages.length === 0) {
      return (
          <div className="animate-fade-in bg-background h-full flex flex-col">
              {header}
              <div className="flex-grow flex flex-col items-center justify-center text-center p-8 text-[#262626]">
                <Mail className="w-16 h-16 mb-4 text-[#262626]" />
                <h2 className="text-lg font-normal text-[#262626]">Your inbox is empty</h2>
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
        
        {isMounted && offerCount > 0 && !showUnreadOnly && (
            <div className="px-4 py-3 border-b">
                <Link href="/offers" className="block cursor-pointer">
                    <div className="bg-secondary rounded-lg p-3 flex items-center gap-3 hover:bg-secondary/80">
                        <Copy className="w-6 h-6 text-[#262626]" />
                        <span className="font-normal flex-grow text-xs text-[#262626]">Respond to offers</span>
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 bg-destructive rounded-full"></div>
                            <span className="text-destructive font-normal text-xs">{offerCount} to action</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-[#262626]" />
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
