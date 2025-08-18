
"use client";

import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, Check, CheckCheck, Filter, ChevronLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSimulation } from '@/contexts/simulation-context';
import React from 'react';
import { cn } from '@/lib/utils';

type MessageType = 'message' | 'bought' | 'depop_message' | 'offer_expired';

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
}

const messages: Message[] = [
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
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/e53e3e/FFFFFF.png?text=D', avatarHint: 'Depop logo D', verified: true },
        text: 'Your issue has been resolved! We appreciate your patience on this.',
        time: '6d',
        unread: false,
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
];


const MessageItem = ({ msg }: { msg: Message }) => {
    const router = useRouter();

    const renderContent = () => {
        switch (msg.type) {
            case 'bought':
                return <p className={cn("text-sm text-foreground truncate flex items-center gap-1.5", msg.unread ? "font-bold" : "text-muted-foreground")}><span>🎉</span> {msg.text}</p>;
            case 'offer_expired':
            case 'depop_message':
                return <p className="text-sm text-muted-foreground truncate">{msg.text}</p>;
            case 'message':
            default:
                 return <p className={cn("text-sm truncate", msg.unread ? "text-foreground font-bold" : "text-muted-foreground")}>{msg.text}</p>;
        }
    };

    const renderLeftImage = () => {
        if (msg.itemImage) {
            return (
                <div className="relative w-12 h-12 flex-shrink-0">
                    <div className="w-12 h-12 rounded-md overflow-hidden bg-muted border">
                        <Image src={msg.itemImage} alt={msg.itemImageHint || 'Item'} data-ai-hint={msg.itemImageHint || ''} width={48} height={48} className="object-cover w-full h-full" />
                    </div>
                    <Avatar className="absolute -bottom-2 -right-2 h-6 w-6 border-2 border-background">
                        <AvatarImage src={msg.user.avatar} alt={msg.user.avatarHint} data-ai-hint={msg.user.avatarHint} />
                        <AvatarFallback>{msg.user.name.substring(0, 1).toUpperCase()}</AvatarFallback>
                    </Avatar>
                </div>
            );
        }
        return (
            <div className="relative">
                <Avatar className="h-12 w-12 border flex-shrink-0">
                    <AvatarImage src={msg.user.avatar} alt={msg.user.avatarHint} data-ai-hint={msg.user.avatarHint} />
                    <AvatarFallback>{msg.user.name.substring(0, 1).toUpperCase()}</AvatarFallback>
                </Avatar>
                {msg.user.verified && (
                    <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full flex items-center justify-center border-2 border-background">
                        <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                )}
            </div>
        );
    }

    return (
        <li onClick={() => router.push(`/chat/${msg.id}`)} className={cn("px-4 py-3 flex items-center gap-4 cursor-pointer transition-colors border-b", msg.unread ? "bg-background" : "bg-muted/50")}>
            {renderLeftImage()}
            <div className="flex-1 min-w-0">
                <p className="font-bold truncate">{msg.user.name}</p>
                {renderContent()}
                <p className="text-xs text-muted-foreground mt-0.5">{msg.time}</p>
            </div>
        </li>
    );
};


export default function TestingTab() {
  const router = useRouter();
  
  const header = (
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-2.5 py-2 flex justify-between items-center border-b">
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => router.back()}>
              <ChevronLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-lg font-bold text-center">Inbox</h1>
          <div className="flex items-center gap-0 justify-end">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Filter className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="icon" className="relative h-9 w-9" onClick={() => router.push('/notifications')}>
                  <Bell className="w-6 h-6" />
                  <div className="absolute top-1.5 right-1.5 min-w-[20px] h-5 px-1.5 flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full border-2 border-background">
                    9+
                  </div>
              </Button>
          </div>
      </header>
  );

  return (
    <div className="animate-fade-in bg-background">
        {header}
        
      <ul className="divide-y divide-border">
        {messages.map((msg) => (
          <MessageItem key={msg.id} msg={msg} />
        ))}
      </ul>
    </div>
  );
}
