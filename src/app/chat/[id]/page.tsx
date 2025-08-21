
"use client";

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, MoreHorizontal, ShieldCheck, ArrowRight, ShoppingBag, Eye, Shirt } from 'lucide-react';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import FloatingActionButtons from '@/components/floating-action-buttons';

const chats = {
    '1': {
        username: 'seller',
        userAvatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg',
        userAvatarHint: 'man avatar',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
            imageHint: 'graphic t-shirt',
            name: 'Branded T-shirt',
            status: 'Order in transit',
            price: '$15',
            originalPrice: '$20',
            progress: 80,
        },
        receipt: {
            orderNumber: '12345-67890',
            purchaseDate: 'May 14, 2025',
            paymentMethod: '**** **** **** 1234',
            subtotal: '$15.00',
            shipping: '$3.00',
            total: '$18.00'
        },
        messages: [
            { type: 'date', content: 'May 12 2025' },
            { type: 'self', content: 'Hey, I am usually a US 8 do you think it will fit?' },
            { type: 'accepted_offer', content: 'Offer accepted', price: '$15', originalPrice: '$20' },
            { type: 'date', content: 'May 13 2025' },
            { type: 'user', content: 'Yes, it runs big so shall be fine.' },
            { type: 'date', content: 'May 14 2025' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order. Most sellers ship within 3 days. We'll keep you posted with updates at the top of this chat."
            },
            { type: 'date', content: 'May 17 2025' },
            {
                type: 'system_visibility',
                title: 'Your order has shipped',
                content: "It's on the way! You can track its progress from the card at the top of this chat."
            },
        ]
    },
    '2': { // Buyer offer
        username: 'buyer',
        userAvatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg',
        userAvatarHint: 'woman smiling',
        sold: true,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2517844097_309e3752e39a4ffda37c5ac7222542a9/P0.jpg',
            imageHint: 'black coat',
            name: 'Black Coat',
            description: 'UK M - £60',
            offerPrice: '£50'
        },
        messages: [
            { type: 'date', content: 'June 1 2024' },
            { type: 'user', content: 'Would you take £50 for this coat?', time: '11:00' },
            { type: 'self', content: 'Yes, I can accept £50.', time: '11:01' },
            { type: 'system', content: 'You sold this item to buyer for £50', time: '11:02' },
            {
                type: 'system_visibility',
                title: 'Ship within 10 days',
                content: "You have 10 days to ship this item, otherwise the order will be automatically cancelled."
            }
        ]
    },
    '3': { // Depop message
        username: 'Depop',
        userAvatar: 'https://media-photos.depop.com/b1/8922539/1891259802_fea18ba56c9240598dab7da4ba24e7b1/U1.jpg',
        userAvatarHint: 'Depop logo',
        item: null,
        messages: [
            { type: 'date', content: 'June 1 2024' },
            { type: 'user', content: 'Important update: Our selling fees are changing.', time: '12:00' },
        ]
    },
    '4': { // DenimDude message
        username: 'DenimDude',
        userAvatar: 'https://media-photos.depop.com/b1/5212281/1744849010_eba07686397046b5a755f825d8e8fe4c/U1.jpg',
        userAvatarHint: 'man profile',
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
            imageHint: 'denim jeans',
            name: 'Vintage Jeans',
            description: 'UK L - £40',
            offerPrice: '£35'
        },
        messages: [
            { type: 'date', content: 'June 1 2024' },
            { type: 'user', content: 'Hello, what are the waist measurements for this?', time: '08:58' },
            { type: 'self', content: '32" waist', time: '08:58' },
        ]
    },
    '5': {
        username: 'molly mae',
        userAvatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg',
        userAvatarHint: 'woman model',
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2407020863_b3e4afdfbe324d0f8f7f554de63b5f94/P0.jpg',
            imageHint: 'white dress',
            name: 'White Summer Dress',
            description: 'UK S - £25',
            offerPrice: '£20'
        },
        messages: [
            { type: 'date', content: 'June 2 2024' },
            { type: 'self', content: 'Hi! Is this dress still available?', time: '10:00' },
        ]
    },
    '6': {
        username: 'VintageFinds',
        userAvatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg',
        userAvatarHint: 'woman posing',
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2517891860_f8e3a2dd8a5441f4acd839a233379819/P0.jpg',
            imageHint: 'leather jacket',
            name: 'Vintage Leather Jacket',
            description: 'UK M - £80',
            offerPrice: '£70'
        },
        messages: [
            { type: 'date', content: 'June 2 2024' },
            { type: 'user', content: 'Is this still available?', time: '14:00' },
        ]
    },
    '7': {
        username: 'RetroGems',
        userAvatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg',
        userAvatarHint: 'woman portrait',
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg',
            imageHint: 'plain t-shirt',
            name: 'Plain T-shirt',
            description: 'UK S - £10',
            offerPrice: '£8'
        },
        messages: [
            { type: 'date', content: 'June 2 2024' },
            { type: 'user', content: 'Can you do a bundle deal?', time: '13:00' },
        ]
    },
    '8': {
        username: 'StyleSavvy',
        userAvatar: 'https://media-photos.depop.com/b1/9635983/2423246253_fc384ac79c4f4ae6be6ecc40a4f445df/U1.jpg',
        userAvatarHint: 'woman looking away',
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
            imageHint: 'blue jeans',
            name: 'Blue Denim Jeans',
            description: 'UK 10 - £30',
            offerPrice: '£25'
        },
        messages: [
            { type: 'date', content: 'June 2 2024' },
            { type: 'user', content: 'What are the measurements?', time: '12:00' },
        ]
    },
    '9': {
        username: 'seller2',
        userAvatar: 'https://media-photos.depop.com/b0/32924431/1220363660_533d842ddc6d4866ae0956361d9de63e/U1.jpg',
        userAvatarHint: 'woman glasses',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg',
            imageHint: 'streetwear outfit',
            name: 'Streetwear Outfit',
            status: 'Order delivered',
            price: '$25',
            originalPrice: '$30',
            progress: 100,
        },
        receipt: {
            orderNumber: '23456-78901',
            purchaseDate: 'June 10, 2024',
            paymentMethod: '**** **** **** 5678',
            subtotal: '$25.00',
            shipping: '$5.00',
            total: '$30.00'
        },
        messages: [
            { type: 'date', content: 'June 9 2024' },
            { type: 'self', content: 'Is this still available?' },
            { type: 'accepted_offer', content: 'Offer accepted', price: '$25', originalPrice: '$30' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order."
            },
        ]
    },
    '10': {
        username: 'seller3',
        userAvatar: 'https://media-photos.depop.com/b1/280524958/2344797374_64b08a8e14a2414d8d565ac9ab600a13/U1.jpg',
        userAvatarHint: 'man portrait',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg',
            imageHint: 'red sneaker',
            name: 'Red Sneakers',
            status: 'Awaiting shipment',
            price: '$42',
            originalPrice: '$50',
            progress: 20,
        },
        receipt: {
            orderNumber: '34567-89012',
            purchaseDate: 'June 11, 2024',
            paymentMethod: '**** **** **** 9012',
            subtotal: '$42.00',
            shipping: '$5.00',
            total: '$47.00'
        },
        messages: [
            { type: 'date', content: 'June 11 2024' },
            { type: 'accepted_offer', content: 'Offer accepted', price: '$42', originalPrice: '$50' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order. Most sellers ship within 3 days. We'll keep you posted with updates at the top of this chat."
            },
        ]
    },
    '11': {
        username: 'seller4',
        userAvatar: 'https://media-photos.depop.com/b1/5460631/2665916369_b9116adf1a1e49678ea5b99b7c7d2c2e/U1.jpg',
        userAvatarHint: 'woman smiling',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2333051779_62165bd3e6354363baeac7479edd55d7/P0.jpg',
            imageHint: 'striped shirt',
            name: 'Striped Shirt',
            status: 'Order in transit',
            price: '$15',
            originalPrice: '$20',
            progress: 75,
        },
        receipt: {
            orderNumber: '45678-90123',
            purchaseDate: 'June 12, 2024',
            paymentMethod: '**** **** **** 3456',
            subtotal: '$15.00',
            shipping: '$3.00',
            total: '$18.00'
        },
        messages: [
            { type: 'date', content: 'June 12 2024' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order."
            },
            { type: 'date', content: 'June 13 2024' },
            {
                type: 'system_visibility',
                title: 'Your order has shipped',
                content: "It's on the way! You can track its progress from the card at the top of this chat."
            },
        ]
    },
    '12': {
        username: 'seller5',
        userAvatar: 'https://media-photos.depop.com/b1/7925445/2336334378_9728740e32b644a9b4cdaae62f29a69c/U1.jpg',
        userAvatarHint: 'man beanie',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg',
            imageHint: 'handbag',
            name: 'Designer Handbag',
            status: 'Order delivered',
            price: '$90',
            originalPrice: '$120',
            progress: 100,
        },
        receipt: {
            orderNumber: '56789-01234',
            purchaseDate: 'June 14, 2024',
            paymentMethod: '**** **** **** 7890',
            subtotal: '$90.00',
            shipping: '$10.00',
            total: '$100.00'
        },
        messages: [
            { type: 'date', content: 'June 14 2024' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order."
            },
        ]
    },
    '13': {
        username: '5evak',
        userAvatar: 'https://media-photos.depop.com/b1/17534857/2411345722_a051d45695fa40cea80a77579dade3ce/U1.jpg',
        userAvatarHint: 'man profile picture',
        offerReceived: true,
        sold: false,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2643597285_545774732b8347a59946aaf710e66339/P0.jpg',
            imageHint: 'white t-shirt',
            name: 'Vintage T-Shirt',
            description: 'Original Price: $1,000.00',
            offerPrice: '$820.00',
        },
        messages: [
            { type: 'date', content: 'June 20 2024' },
            { type: 'user', content: 'Hi, would you accept $820 for this?', time: '09:00' },
        ]
    },
    '14': {
        username: 'payne_ella136',
        userAvatar: 'https://media-photos.depop.com/b1/10967746/1527070493_7e17c00e47854b7c86f3b3cc675f41d5/U1.jpg',
        userAvatarHint: 'woman smiling',
        offerReceived: true,
        sold: false,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2619290484_8c9d4010ca9747f2bf2ed3e6c6a17378/P0.jpg',
            imageHint: 'red sneaker',
            name: 'Red Sneakers',
            description: 'Original Price: $1,000.00',
            offerPrice: '$820.00',
        },
        messages: [
            { type: 'date', content: 'June 20 2024' },
            { type: 'user', content: 'Offering $820', time: '10:30' },
        ]
    },
    '15': {
        username: 'usretro',
        userAvatar: 'https://media-photos.depop.com/b0/24488266/873811200_d7f7e631796f49908aba5ca93d202d1c/U1.jpg',
        userAvatarHint: 'woman portrait',
        offerReceived: true,
        sold: false,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
            imageHint: 'blue jeans',
            name: 'Vintage Denim Jeans',
            description: 'Original Price: $1,000.00',
            offerPrice: '$820.00',
        },
        messages: [
            { type: 'date', content: 'June 20 2024' },
            { type: 'user', content: 'Can you do $820?', time: '11:15' },
        ]
    },
    '16': {
        username: 'thriftgod',
        userAvatar: 'https://media-photos.depop.com/b1/12561873/1791675056_5fcf367636c948c88137818f46cfb08a/U1.jpg',
        userAvatarHint: 'dog wearing glasses',
        offerReceived: true,
        sold: false,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
            imageHint: 'patterned t-shirt',
            name: 'Patterned T-Shirt',
            description: 'Original Price: $70.00',
            offerPrice: '$55.00',
        },
        messages: [
            { type: 'date', content: 'June 21 2024' },
            { type: 'user', content: 'Would you take $55?', time: '14:00' },
        ]
    },
    '17': {
        username: 'stylequeen',
        userAvatar: 'https://media-photos.depop.com/b0/29265093/1223935637_c514fa0e2e9443b5847cd632f044f3c7/U1.jpg',
        userAvatarHint: 'woman fashion model',
        offerReceived: true,
        sold: false,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2517960263_c42bd9a23d26425fba401f50ad3a9d9e/P0.jpg',
            imageHint: 'brown jacket',
            name: 'Brown Jacket',
            description: 'Original Price: $120.00',
            offerPrice: '$95.00',
        },
        messages: [
            { type: 'date', content: 'June 21 2024' },
            { type: 'user', content: 'I can do $95 for this', time: '14:30' },
        ]
    },
    '27': {
        username: 'retrorevival',
        userAvatar: 'https://media-photos.depop.com/b1/5212281/1744849010_eba07686397046b5a755f825d8e8fe4c/U1.jpg',
        userAvatarHint: 'man smiling',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg',
            imageHint: 'graphic t-shirt',
            name: 'Graphic T-shirt',
            status: 'Awaiting shipment',
            price: '$28.00',
            originalPrice: '$35.00',
            progress: 20,
        },
        receipt: {
            orderNumber: '67890-12345',
            purchaseDate: 'June 21, 2024',
            paymentMethod: '**** **** **** 1111',
            subtotal: '$28.00',
            shipping: '$5.00',
            total: '$33.00'
        },
        messages: [
            { type: 'date', content: 'June 21 2024' },
            { type: 'self', content: 'Hi, is this still available?' },
            { type: 'user', content: 'Yes it is!' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order. Most sellers ship within 3 days. We'll keep you posted with updates at the top of this chat."
            },
        ]
    },
    '28': {
        username: 'urbanthreads',
        userAvatar: 'https://media-photos.depop.com/b1/47474777/1803820770_d2c531404ab54680af1d9aff84decd4b/U1.jpg',
        userAvatarHint: 'woman model',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg',
            imageHint: 'colorful sneakers',
            name: 'Colorful Sneakers',
            status: 'Awaiting shipment',
            price: '$65.00',
            originalPrice: '$80.00',
            progress: 20,
        },
        receipt: {
            orderNumber: '78901-23456',
            purchaseDate: 'June 21, 2024',
            paymentMethod: '**** **** **** 2222',
            subtotal: '$65.00',
            shipping: '$7.00',
            total: '$72.00'
        },
        messages: [
            { type: 'date', content: 'June 21 2024' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order. Most sellers ship within 3 days. We'll keep you posted with updates at the top of this chat."
            },
        ]
    },
    '29': {
        username: 'stylesource',
        userAvatar: 'https://media-photos.depop.com/b1/35672005/2637117747_909182c600a347cba48c15786693b78d/U1.jpg',
        userAvatarHint: 'woman smiling',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/b1/24488266/2751195471_5e55028ca57f49c48cf18a1ed9db97ee/P0.jpg',
            imageHint: 'denim shorts',
            name: 'Denim Shorts',
            status: 'Order delivered',
            price: '$45.00',
            originalPrice: '$55.00',
            progress: 100,
        },
        receipt: {
            orderNumber: '89012-34567',
            purchaseDate: 'June 21, 2024',
            paymentMethod: '**** **** **** 3333',
            subtotal: '$45.00',
            shipping: '$5.00',
            total: '$50.00'
        },
        messages: [
            { type: 'date', content: 'June 21 2024' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order."
            },
            { type: 'date', content: 'June 22 2024' },
            {
                type: 'system_visibility',
                title: 'Your order has shipped',
                content: "It's on the way!"
            },
            { type: 'date', content: 'June 24 2024' },
            {
                type: 'system_visibility',
                title: 'Your order was delivered',
                content: "We hope you love it!"
            },
        ]
    },
    '30': {
        username: 'chicfinds',
        userAvatar: 'https://media-photos.depop.com/b1/9574255/1870199394_1291829581a04eb5b867f4c58cce71fc/U1.jpg',
        userAvatarHint: 'woman portrait',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/r1/24152143/2433528881_3c3508a068194745a518c88110fc7408/P0.jpg',
            imageHint: 'leather handbag',
            name: 'Leather Handbag',
            status: 'Order in transit',
            price: '$120.00',
            originalPrice: '$150.00',
            progress: 75,
        },
        receipt: {
            orderNumber: '90123-45678',
            purchaseDate: 'June 21, 2024',
            paymentMethod: '**** **** **** 4444',
            subtotal: '$120.00',
            shipping: '$10.00',
            total: '$130.00'
        },
        messages: [
            { type: 'date', content: 'June 21 2024' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order."
            },
            { type: 'date', content: 'June 22 2024' },
            {
                type: 'system_visibility',
                title: 'Your order has shipped',
                content: "It's on the way! You can track its progress from the card at the top of this chat."
            },
        ]
    },
    '31': {
        username: 'nextup',
        userAvatar: 'https://media-photos.depop.com/b1/9635983/2423246253_fc384ac79c4f4ae6be6ecc40a4f445df/U1.jpg',
        userAvatarHint: 'man smiling',
        purchased: true,
        item: {
            image: 'https://media-photos.depop.com/b1/24152143/2333062840_6db7a64c105640e284831ece527c5002/P0.jpg',
            imageHint: 'grey tracksuit',
            name: 'Grey Tracksuit',
            status: 'Awaiting shipment',
            price: '$32.00',
            originalPrice: '$40.00',
            progress: 20,
        },
        receipt: {
            orderNumber: '01234-56789',
            purchaseDate: 'June 21, 2024',
            paymentMethod: '**** **** **** 5555',
            subtotal: '$32.00',
            shipping: '$5.00',
            total: '$37.00'
        },
        messages: [
            { type: 'date', content: 'June 21 2024' },
            {
                type: 'system_visibility',
                title: 'You bought this item',
                content: "The seller has received your order. Most sellers ship within 3 days. We'll keep you posted with updates at the top of this chat."
            },
        ]
    },
};

type ChatId = keyof typeof chats;

const MessageBubble = ({ message, chatData }: { message: any; chatData: any; }) => {
    switch (message.type) {
        case 'user':
            return (
                 <div className="flex items-start gap-2.5 my-2">
                    <Avatar className="h-8 w-8 border">
                        <AvatarImage src={chatData.userAvatar} data-ai-hint={chatData.userAvatarHint} />
                        <AvatarFallback>{chatData.username.substring(0,1).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="grid">
                        <div className="bg-muted p-3 rounded-r-lg rounded-t-lg max-w-[220px] sm:max-w-xs">
                            <p className="text-sm">{message.content}</p>
                        </div>
                        {message.time && <p className="text-xs text-muted-foreground mt-1 justify-self-start">{message.time}</p>}
                    </div>
                </div>
            );
        case 'self':
            return (
                <div className="flex justify-end my-2">
                    <div className="grid">
                        <div className="bg-primary text-primary-foreground p-3 rounded-l-lg rounded-t-lg max-w-[220px] sm:max-w-xs">
                            <p className="text-sm">{message.content}</p>
                        </div>
                         {message.time && <p className="text-xs text-muted-foreground mt-1 justify-self-end">{message.time}</p>}
                    </div>
                </div>
            );
        case 'date':
            return (
                <div className="text-center text-xs text-muted-foreground my-4">
                    {message.content}
                </div>
            );
        case 'system':
            return (
                <div className="text-center my-4">
                    <div className="inline-block bg-secondary p-3 rounded-lg">
                        <div className="flex flex-col items-center gap-1.5">
                            <ShoppingBag className="w-6 h-6 text-foreground"/>
                            <p className="text-sm font-semibold text-foreground">{message.content}</p>
                            <p className="text-xs text-muted-foreground">{message.time}</p>
                        </div>
                    </div>
                </div>
            );
        case 'accepted_offer':
            return (
                <div className="flex justify-end my-2">
                    <div className="grid">
                        <div className="bg-muted p-3 rounded-lg max-w-[220px] sm:max-w-xs">
                            <p className="text-sm font-bold">{message.price} <span className="line-through text-muted-foreground font-normal">{message.originalPrice}</span></p>
                            <p className="text-sm text-foreground">{message.content}</p>
                        </div>
                    </div>
                </div>
            );
        case 'system_visibility':
            return (
                <div className="my-4 border-t pt-4">
                     <div className="flex items-start gap-3 text-muted-foreground">
                        <Eye className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <div className="text-sm w-full">
                            <p className="text-xs">Only visible to you</p>
                            <p className="font-bold text-foreground text-base">{message.title}</p>
                            <p className="text-muted-foreground">{message.content}</p>
                        </div>
                    </div>
                </div>
            );
        default:
            return null;
    }
};

const ChatPage = () => {
    const router = useRouter();
    const params = useParams();
    const chatId = params.id as ChatId;
    const [isAccepted, setIsAccepted] = React.useState(false);

    const chatData = chats[chatId] || chats['4']; // Fallback to a default chat

    const handleAccept = () => {
        setIsAccepted(true);
    };

    return (
         <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative animate-fade-in">
                <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-between border-b">
                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => router.back()}>
                        <ChevronLeft className="w-6 h-6" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8 border">
                           <AvatarImage src={chatData.userAvatar} data-ai-hint={chatData.userAvatarHint} />
                           <AvatarFallback>{chatData.username.substring(0,1).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <h1 className="text-lg font-bold">{chatData.username}</h1>
                    </div>
                    {chatData.sold || (chatData as any).purchased ? (
                        <div className="h-9 w-9" />
                    ) : (
                        <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => router.back()}>
                            <MoreHorizontal className="w-6 h-6" />
                        </Button>
                    )}
                </header>
                
                <div className="flex-1 overflow-y-auto px-4 pt-4 scrollbar-hide">
                    {chatData.item && (
                         <div className="bg-muted/50 rounded-lg p-3 mb-4">
                            {(chatData as any).purchased ? (
                                <>
                                    <div className="flex items-center gap-3">
                                        <div className="w-16 h-16 bg-muted rounded-md overflow-hidden flex-shrink-0 flex items-center justify-center">
                                            {chatData.item.image ? (
                                                <Image src={chatData.item.image} data-ai-hint={(chatData.item as any).imageHint} alt={chatData.item.name} width={64} height={64} className="object-cover"/>
                                            ) : (
                                                <Shirt className="w-8 h-8 text-muted-foreground" />
                                            )}
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-sm font-medium">{chatData.item.name}</p>
                                                    <p className="text-sm text-blue-600 font-semibold">{(chatData.item as any).status}</p>
                                                </div>
                                                <p className="text-sm font-bold">{(chatData.item as any).price} <span className="line-through text-muted-foreground font-normal">{(chatData.item as any).originalPrice}</span></p>
                                            </div>
                                            <Progress value={(chatData.item as any).progress} className="mt-2 h-2" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 mt-3">
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button variant="secondary" className="w-full font-bold">View receipt</Button>
                                            </DialogTrigger>
                                            <DialogContent className="sm:max-w-md">
                                                <DialogHeader>
                                                    <DialogTitle>Order Receipt</DialogTitle>
                                                    <DialogDescription>
                                                        A summary of your purchase from {chatData.username}.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <div className="space-y-4 pt-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
                                                            {chatData.item.image ? (
                                                                <Image src={chatData.item.image} data-ai-hint={(chatData.item as any).imageHint} alt={chatData.item.name} width={64} height={64} className="object-cover"/>
                                                            ) : (
                                                                <Shirt className="w-8 h-8 text-muted-foreground" />
                                                            )}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold">{(chatData.item as any).name}</p>
                                                            <p className="text-xs text-muted-foreground">Order #{(chatData.receipt as any).orderNumber}</p>
                                                        </div>
                                                    </div>
                                                    <div className="border-t pt-4 space-y-2 text-xs">
                                                        <div className="flex justify-between">
                                                            <span className="text-muted-foreground">Subtotal</span>
                                                            <span>{(chatData.receipt as any).subtotal}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-muted-foreground">Shipping</span>
                                                            <span>{(chatData.receipt as any).shipping}</span>
                                                        </div>
                                                        <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                                                            <span>Total Paid</span>
                                                            <span>{(chatData.receipt as any).total}</span>
                                                        </div>
                                                    </div>
                                                    <div className="border-t pt-4 space-y-2 text-xs text-muted-foreground">
                                                        <div className="flex justify-between">
                                                            <span>Purchase date</span>
                                                            <span>{(chatData.receipt as any).purchaseDate}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span>Paid with</span>
                                                            <span>{(chatData.receipt as any).paymentMethod}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                        <Button asChild className="w-full font-bold bg-foreground text-background hover:bg-foreground/90">
                                            <Link href="https://www.evri.com/track-a-parcel" target="_blank" rel="noopener noreferrer">Track order</Link>
                                        </Button>
                                    </div>
                                </>
                             ) : (
                                <>
                                    <div className="flex items-center gap-3">
                                        <div className="w-16 h-16 bg-muted rounded-md overflow-hidden flex-shrink-0 flex items-center justify-center">
                                        {chatData.item.image ? (
                                            <Image src={chatData.item.image} data-ai-hint={(chatData.item as any).imageHint} alt={chatData.item.name} width={64} height={64} className="object-cover"/>
                                        ) : (
                                            <Shirt className="w-8 h-8 text-muted-foreground" />
                                        )}
                                        </div>
                                        <div className="flex-grow">
                                            <p className="text-sm font-medium">{chatData.item.name}</p>
                                            <p className="text-sm text-muted-foreground">{(chatData.item as any).description}</p>
                                        </div>
                                    </div>
                                    {chatData.sold ? (
                                        <div className="grid grid-cols-2 gap-2 mt-3">
                                            <Button variant="secondary" size="sm" className="font-bold whitespace-normal h-auto" asChild>
                                                <Link href="https://depophelp.zendesk.com/hc/en-gb/articles/16523025929617-How-to-ship-UK" target="_blank" rel="noopener noreferrer">
                                                    View shipping instructions
                                                </Link>
                                            </Button>
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button className="font-bold bg-foreground text-background hover:bg-foreground/90">Ship now</Button>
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
                                        </div>
                                    ) : (chatData as any).offerReceived ? (
                                        <div className="grid grid-cols-2 gap-3 mt-3">
                                            <Button variant="outline" size="lg" className="h-11 font-bold rounded-full" disabled={isAccepted}>Counter</Button>
                                            {isAccepted ? (
                                                <Button size="lg" className="h-11 font-bold bg-green-600 text-white hover:bg-green-600/90 rounded-full" disabled>
                                                    Accepted
                                                </Button>
                                            ) : (
                                                <Button onClick={handleAccept} size="lg" className="h-11 font-bold bg-foreground text-background hover:bg-foreground/90 rounded-full">
                                                    Accept
                                                </Button>
                                            )}
                                        </div>
                                    ) : (
                                        <Button className="w-full mt-3 font-bold" variant="outline">Offer {(chatData.item as any).offerPrice}</Button>
                                    )}
                                </>
                            )}
                        </div>
                    )}

                    {!(chatData as any).purchased && (
                        <div className="bg-muted/50 rounded-lg p-3 mb-4 text-center">
                            <div className="flex justify-center items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-muted-foreground"/>
                                <p className="font-bold text-xs">Keep it on Depop</p>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Never share personal info like your email or phone number. To stay protected, don&apos;t follow links to buy or sell outside the app. <a href="#" className="underline">Learn more</a></p>
                        </div>
                    )}

                    {chatData.messages.map((msg, index) => <MessageBubble key={index} message={msg} chatData={chatData}/>)}
                </div>

                <footer className="p-4 border-t bg-background">
                    <div className="relative">
                        <Input placeholder="Write a private message" className="rounded-md pr-12 h-11 border-input" />
                         <Button variant="ghost" size="icon" className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 text-background bg-muted-foreground hover:bg-muted-foreground/90 rounded-full">
                            <ArrowRight className="w-5 h-5" />
                        </Button>
                    </div>
                </footer>
                <FloatingActionButtons />
            </div>
        </div>
    )
}

export default ChatPage;

    

    