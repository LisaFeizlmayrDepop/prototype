"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, Filter, Ticket } from 'lucide-react';
import Image from 'next/image';

type MessageType = 'buyer_offer' | 'seller_offer' | 'message' | 'system' | 'special_offer' | 'dismissed_offer';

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
        id: 1,
        type: 'buyer_offer',
        user: { name: 'neemzpop', avatar: 'https://images.unsplash.com/photo-1537815749002-de6a533c64db?w=40&h=40&fit=crop', avatarHint: 'cartoon character' },
        text: '',
        price: '£15',
        time: '1 hour ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1581655353422-5b0d02403f56?w=64&h=64&fit=crop',
        itemImageHint: 'blue jacket'
    },
    {
        id: 2,
        type: 'seller_offer',
        user: { name: 'Rallyretro', avatar: 'https://images.unsplash.com/photo-1615789591457-74a63395c990?w=40&h=40&fit=crop', avatarHint: 'abstract color' },
        text: '',
        price: '£20.50',
        time: '1 hour ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=64&h=64&fit=crop',
        itemImageHint: 'checkered shirt'
    },
    {
        id: 3,
        type: 'message',
        user: { name: 'Nicolas Beige', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop', avatarHint: 'man smiling' },
        text: 'Ah cheers mate, likewise...',
        time: '1 hour ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=64&h=64&fit=crop',
        itemImageHint: 'checkered shirt'
    },
    {
        id: 4,
        type: 'buyer_offer',
        user: { name: 'Stargarmz', avatar: 'https://placehold.co/40x40/000000/FFFFFF.png?text=S', avatarHint: 'S logo' },
        text: '',
        price: '£15.00',
        time: '1 hour ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1598554747476-8f42a715aaa4?w=64&h=64&fit=crop',
        itemImageHint: 'black jacket'
    },
     {
        id: 5,
        type: 'seller_offer',
        user: { name: 'Stargarmz', avatar: 'https://placehold.co/40x40/000000/FFFFFF.png?text=S', avatarHint: 'S logo' },
        text: '',
        price: '£28.50',
        time: '1 hour ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1633966887768-64f9a867bdba?w=64&h=64&fit=crop',
        itemImageHint: 'black t-shirt'
    },
    {
        id: 6,
        type: 'special_offer',
        user: { name: 'Kie02', avatar: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=40&h=40&fit=crop', avatarHint: 'man posing' },
        text: 'Sent you a special offer',
        time: '1 hour ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=64&h=64&fit=crop',
        itemImageHint: 'beige jacket'
    },
     {
        id: 7,
        type: 'dismissed_offer',
        user: { name: 'VTC_vintage', avatar: 'https://placehold.co/40x40/000000/FFFFFF.png?text=VTC', avatarHint: 'VTC logo' },
        text: 'Dismissed your offer',
        time: '2 hours ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=64&h=64&fit=crop',
        itemImageHint: 'beige jacket'
    },
    {
        id: 8,
        type: 'system',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/e53e3e/FFFFFF.png?text=D', avatarHint: 'Depop logo D' },
        text: 'Your payout is on its way!',
        time: '1 day ago',
        unread: false,
    },
];

const MessageItem = ({ msg }: { msg: Message }) => {
    const router = useRouter();

    const renderContent = () => {
        switch (msg.type) {
            case 'buyer_offer':
                return <p className="text-sm font-semibold flex items-center gap-1.5"><span>💰</span><span>{msg.price}</span></p>;
            case 'seller_offer':
                return <p className="text-sm font-semibold flex items-center gap-1.5"><Ticket className="w-4 h-4 text-muted-foreground" /> <span>{msg.price}</span></p>;
            case 'message':
                return <p className="text-sm text-foreground truncate">{msg.text}</p>;
            case 'system':
            case 'special_offer':
            case 'dismissed_offer':
            default:
                return <p className="text-sm text-muted-foreground truncate">{msg.text}</p>;
        }
    };

    return (
        <li onClick={() => router.push(`/chat/${msg.id}`)} className="px-4 py-3 flex items-center gap-4 hover:bg-accent cursor-pointer transition-colors border-b">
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
        </li>
    );
};


export default function InboxTab() {
  const [activeFilter, setActiveFilter] = useState('selling offers');
  const router = useRouter();
  
  return (
    <div className="animate-fade-in bg-background">
        <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-2 flex justify-between items-center border-b">
            <div className="w-20"></div> {/* Spacer */}
            <h1 className="text-xl font-bold text-center">Inbox</h1>
            <div className="flex items-center gap-0 w-20 justify-end">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Filter className="w-6 h-6" />
                </Button>
                <Button variant="ghost" size="icon" className="relative h-9 w-9" onClick={() => router.push('/notifications')}>
                    <Bell className="w-6 h-6" />
                    <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-red-500 ring-1 ring-background"></div>
                </Button>
            </div>
        </header>
        
        <div className="px-4 py-3 border-b">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
                <Button 
                    variant={activeFilter === 'selling offers' ? 'default' : 'secondary'} 
                    className="rounded-full h-8 px-3 text-sm font-semibold whitespace-nowrap"
                    onClick={() => setActiveFilter('selling offers')}
                >
                    Selling offers
                </Button>
                <Button 
                    variant={activeFilter === 'to ship' ? 'default' : 'secondary'} 
                    className="rounded-full h-8 px-3 text-sm font-semibold whitespace-nowrap"
                    onClick={() => setActiveFilter('to ship')}
                >
                    To ship
                </Button>
                <Button 
                    variant={activeFilter === 'unread' ? 'default' : 'secondary'} 
                    className="rounded-full h-8 px-3 text-sm font-semibold whitespace-nowrap"
                    onClick={() => setActiveFilter('unread')}
                >
                    Unread
                </Button>
            </div>
        </div>

      <ul>
        {messages.map((msg) => (
          <MessageItem key={msg.id} msg={msg} />
        ))}
      </ul>
    </div>
  );
}
