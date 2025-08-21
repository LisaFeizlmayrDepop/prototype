
"use client";

import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, SlidersHorizontal, ChevronLeft, Check, Copy, ChevronRight } from 'lucide-react';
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


type MessageType = 'message' | 'bought' | 'sold' | 'depop_message' | 'offer_expired' | 'buyer_offer' | 'seller_offer';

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
        id: 13,
        type: 'buyer_offer',
        user: { name: '5evak', avatar: 'https://media-photos.depop.com/b1/17534857/2411345722_a051d45695fa40cea80a77579dade3ce/U1.jpg', avatarHint: 'man profile picture', verified: true },
        text: "Offer Received: $820.00",
        time: '1h',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg',
        itemImageHint: 'white t-shirt',
        price: "$820.00"
    },
    {
        id: 14,
        type: 'buyer_offer',
        user: { name: 'payne_ella136', avatar: 'https://media-photos.depop.com/b1/10967746/1527070493_7e17c00e47854b7c86f3b3cc675f41d5/U1.jpg', avatarHint: 'woman smiling' },
        text: "Offer Received: $820.00",
        time: '2h',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg',
        itemImageHint: 'red sneaker',
        price: "$820.00"
    },
    {
        id: 15,
        type: 'buyer_offer',
        user: { name: 'usretro', avatar: 'https://media-photos.depop.com/b0/24488266/873811200_d7f7e631796f49908aba5ca93d202d1c/U1.jpg', avatarHint: 'woman portrait' },
        text: "Offer Received: $820.00",
        time: '3h',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
        itemImageHint: 'blue jeans',
        price: "$820.00"
    },
    {
        id: 16,
        type: 'buyer_offer',
        user: { name: 'thriftgod', avatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg', avatarHint: 'dog wearing glasses' },
        text: "Offer Received: $55.00",
        time: '4h',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
        itemImageHint: 'patterned t-shirt',
        price: "$55.00"
    },
    {
        id: 17,
        type: 'buyer_offer',
        user: { name: 'stylequeen', avatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg', avatarHint: 'woman fashion model' },
        text: "Offer Received: $95.00",
        time: '5h',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517960263_c42bd9a23d26425fba401f50ad3a9d9e/P0.jpg',
        itemImageHint: 'brown jacket',
        price: "$95.00"
    },
    {
        id: 101,
        type: 'seller_offer',
        user: { name: 'retro_chic', avatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg', avatarHint: 'woman in blazer' },
        text: 'You received an offer',
        price: '$45.00',
        time: '1m',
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
        time: '2m',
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
        time: '5m',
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
        time: '10m',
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
        time: '12m',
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
        time: '15m',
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
        time: '20m',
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
        time: '22m',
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
        time: '25m',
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
        time: '30m',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
        itemImageHint: 'denim jeans'
    },
    {
        id: 46,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg', avatarHint: 'Depop logo', verified: true },
        text: 'Your payout is on the way!',
        time: '1m',
        unread: true,
    },
    {
        id: 47,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg', avatarHint: 'Depop logo', verified: true },
        text: 'Action required: Please verify your identity.',
        time: '2m',
        unread: true,
    },
    {
        id: 48,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg', avatarHint: 'Depop logo', verified: true },
        text: 'Fee-free selling starts this weekend!',
        time: '3m',
        unread: true,
    },
    {
        id: 27,
        type: 'bought',
        user: { name: 'retrorevival', avatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg', avatarHint: 'man smiling' },
        text: 'You bought this item for $28',
        price: '$28',
        time: '1m',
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
        time: '2m',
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
        time: '3m',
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
        time: '4m',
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
        time: '5m',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg',
        itemImageHint: 'grey tracksuit'
    },
    {
        id: 18,
        type: 'sold',
        user: { name: 'fashionista', avatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg', avatarHint: 'woman posing' },
        text: 'You sold this item for $10',
        price: '$10',
        time: '1h',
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
        time: '2h',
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
        time: '3h',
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
        time: '4h',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg',
        itemImageHint: 'summer dress'
    },
    {
        id: 1,
        type: 'message',
        user: { name: 'John C', avatar: 'https://media-photos.depop.com/b1/24152143/2517844097_309e3752e39a4ffda37c5ac7222542a9/P0.jpg', avatarHint: 'checked pattern', verified: true },
        text: "Hey, do you think this could fit a UK10?",
        time: '4h',
        unread: true,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517844097_309e3752e39a4ffda37c5ac7222542a9/P0.jpg',
        itemImageHint: 'blue polo shirt'
    },
    {
        id: 2,
        type: 'message',
        user: { name: 'Olly spark', avatar: 'https://media-photos.depop.com/b1/5212281/1744849010_eba07686397046b5a755f825d8e8fe4c/U1.jpg', avatarHint: 'man in hoodie', verified: true },
        text: "Hey mate how are you I see you've been liking a few things how may I...",
        time: '21h',
        unread: true,
    },
    {
        id: 3,
        type: 'message',
        user: { name: 'Chinaza', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'woman portrait' },
        text: "Is this glossy or matt?",
        time: '1d',
        unread: false,
        itemImage: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg',
        itemImageHint: 'gold handbag'
    },
    {
        id: 4,
        type: 'bought',
        user: { name: 'Chinaza', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'woman portrait' },
        text: "Bought your item",
        time: '3d',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg',
        itemImageHint: 'black jacket'
    },
    {
        id: 5,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg', avatarHint: 'Depop logo', verified: true },
        text: 'Your issue has been resolved! We appreciate your patience on this.',
        time: '6d',
        unread: true,
    },
     {
        id: 7,
        type: 'message',
        user: { name: 'Chinaza', avatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg', avatarHint: 'woman portrait' },
        text: 'Cheers mate!',
        time: '2w',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg',
        itemImageHint: 'shirt'
    },
    {
        id: 6,
        type: 'offer_expired',
        user: { name: 'Kim Lee', avatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg', avatarHint: 'woman portrait' },
        text: 'Offer expired',
        time: '1w',
        unread: false,
        itemImage: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
        itemImageHint: 'blue jeans'
    },
];


const MessageItem = ({ msg }: { msg: Message }) => {
    const router = useRouter();

    const renderContent = () => {
        switch (msg.type) {
            case 'bought':
                return <p className={cn("truncate text-[12px]", msg.unread ? "font-bold" : "font-[400]", "text-[#262626]")}><span>🎉</span> Bought your item</p>;
            case 'sold':
                return <p className={cn("truncate text-[12px]", msg.unread ? "font-bold" : "font-[400]", "text-[#262626]")}><span>🎉</span> {msg.text}</p>;
            case 'buyer_offer':
                return <p className={cn("truncate text-[12px]", msg.unread ? "font-bold" : "font-[400]", "text-[#262626]")}><span>💰</span> Offer received: {msg.price}</p>;
            case 'seller_offer':
                 return <p className={cn("truncate text-[12px]", msg.unread ? "font-bold" : "font-[400]", "text-[#262626]")}><span>💰</span> {msg.text}: {msg.price}</p>;
            case 'offer_expired':
            case 'depop_message':
                return <p className={cn("truncate text-[12px]", msg.unread ? "font-bold" : "font-[400]", "text-[#262626]")}>{msg.text}</p>;
            case 'message':
            default:
                 return <p className={cn("truncate text-[12px]", msg.unread ? "font-[700]" : "font-[400]", "text-[#262626]")}>{msg.text}</p>;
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
            </div>
        );
    }

    return (
        <li onClick={() => router.push(`/chat/${msg.id}`)} className={cn("px-4 py-3 flex items-center gap-4 cursor-pointer transition-colors", msg.unread ? "bg-neutral-100" : "bg-white")}>
            {renderLeftImage()}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                    <p className={cn("truncate text-[12px]", msg.unread ? "font-[700]" : "font-[400]", "text-[#262626]")}>{msg.user.name}</p>
                    {msg.user.verified && (
                        <CheckCircle className="w-3 h-3" />
                    )}
                </div>
                {renderContent()}
                <p className="text-[12px] font-[400] text-[#747474] mt-0.5">{msg.time}</p>
            </div>
        </li>
    );
};


export default function TestingTab() {
  const router = useRouter();
  const { messageCount, depopMessageCount, offerCount, sellerOfferCount, purchaseCount, saleCount, likeCount } = useSimulation();
  const [isMounted, setIsMounted] = React.useState(false);
  const [activeFilter, setActiveFilter] = React.useState('all');
  const [showUnreadOnly, setShowUnreadOnly] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const hasUnreadNotifications = isMounted && (likeCount > 0 || saleCount > 0);
  
  const header = (
    <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-between">
        <div className="w-1/3">
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => router.back()}>
              <ChevronLeft className="w-6 h-6" />
          </Button>
        </div>
        <div className="w-1/3 text-center">
          <h1 className="text-base font-bold">Inbox</h1>
        </div>
        <div className="w-1/3 flex items-center gap-0 justify-end">
            <Button variant={showUnreadOnly ? "secondary" : "ghost"} size="icon" className="h-9 w-9" onClick={() => setShowUnreadOnly(!showUnreadOnly)}>
                <SlidersHorizontal className="w-6 h-6" />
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

  const allSimulatedMessages = messages.filter(msg => msg.type === 'message' && msg.unread);
  const allDepopMessages = messages.filter(msg => msg.type === 'depop_message' && msg.unread);
  const allBuyerOffers = messages.filter(msg => msg.type === 'buyer_offer' && msg.unread);
  const allSellerOffers = messages.filter(msg => msg.type === 'seller_offer' && msg.unread);
  const allPurchases = messages.filter(msg => msg.type === 'bought' && msg.unread);
  const allSales = messages.filter(msg => msg.type === 'sold' && msg.unread);

  let displayedMessages = messages.filter(msg => {
    if (!msg.unread) {
        return true;
    }
    
    if (!isMounted) {
        return false;
    }

    if (msg.type === 'message') {
        const index = allSimulatedMessages.findIndex(m => m.id === msg.id);
        return index < messageCount;
    }

    if (msg.type === 'depop_message') {
        const index = allDepopMessages.findIndex(m => m.id === msg.id);
        return index < depopMessageCount;
    }
    
    if (msg.type === 'buyer_offer') {
        const index = allBuyerOffers.findIndex(m => m.id === msg.id);
        return index < offerCount;
    }
    
    if (msg.type === 'seller_offer') {
        const index = allSellerOffers.findIndex(m => m.id === msg.id);
        return index < sellerOfferCount;
    }

    if (msg.type === 'bought') {
        const index = allPurchases.findIndex(m => m.id === msg.id);
        return index < purchaseCount;
    }

    if (msg.type === 'sold') {
        const index = allSales.findIndex(s => s.id === msg.id);
        return index < saleCount;
    }

    return true;
  });

  const filters = ['all', 'messages', 'buying', 'selling'];

  if (activeFilter !== 'all') {
    displayedMessages = displayedMessages.filter(msg => {
      if (activeFilter === 'messages') {
        return msg.type === 'message' || msg.type === 'depop_message';
      }
      if (activeFilter === 'buying') {
        return msg.type === 'bought' || msg.type === 'seller_offer';
      }
      if (activeFilter === 'selling') {
        return msg.type === 'sold' || msg.type === 'buyer_offer';
      }
      return true;
    });
  }

  if (showUnreadOnly) {
    displayedMessages = displayedMessages.filter(msg => msg.unread);
  }

  return (
    <div className="animate-fade-in bg-background">
        {header}

        <div className="p-4">
            <div className="flex gap-2">
                {filters.map(filter => (
                    <Button 
                        key={filter} 
                        variant={activeFilter === filter ? 'default' : 'outline'}
                        size="sm"
                        className={cn("rounded-full capitalize text-xs", activeFilter === filter && "bg-black text-white hover:bg-black/80")}
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter}
                    </Button>
                ))}
            </div>
        </div>
        
        {isMounted && offerCount > 0 && !showUnreadOnly && (
            <div className="px-4 py-3">
                <Link href="/offers" className="block cursor-pointer">
                    <div className="bg-white rounded-lg p-3 flex items-center gap-3">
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
