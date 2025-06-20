import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bell, ChevronRight, Filter, FileText } from 'lucide-react';
import Image from 'next/image';

type MessageType = 'buyer_offer' | 'seller_offer' | 'user_message' | 'depop_message';

interface Message {
  id: number;
  type: MessageType;
  user: {
    name: string;
    avatar: string;
    avatarHint: string;
  };
  time: string;
  unread: boolean;
  offerPrice?: string;
  itemImage?: string;
  itemImageHint?: string;
  messagePreview?: string;
}

const messages: Message[] = [
    {
        id: 1,
        type: 'buyer_offer',
        user: { name: '5', avatar: 'https://images.unsplash.com/photo-1528977695568-7d14988e0254?w=40&h=40&fit=crop', avatarHint: 'man silhouette' },
        time: '2 hours ago',
        unread: true,
        offerPrice: '$820',
        itemImage: 'https://placehold.co/64x64/f8f8f8/c0c0c0.png',
        itemImageHint: 'shop stats'
    },
    {
        id: 2,
        type: 'buyer_offer',
        user: { name: 'Ella', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop', avatarHint: 'woman portrait' },
        time: '2 hours ago',
        unread: true,
        offerPrice: '$820',
        itemImage: 'https://placehold.co/64x64/f8f8f8/c0c0c0.png',
        itemImageHint: 'shop stats'
    },
    {
        id: 3,
        type: 'buyer_offer',
        user: { name: 'REVOLVER', avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=40&h=40&fit=crop', avatarHint: 'man wearing glasses' },
        time: '9 hours ago',
        unread: true,
        offerPrice: '$820',
        itemImage: 'https://placehold.co/64x64/f8f8f8/c0c0c0.png',
        itemImageHint: 'shop stats'
    },
    {
        id: 4,
        type: 'user_message',
        user: { name: 'Kerry Badertscher', avatar: 'https://images.unsplash.com/photo-1518701057912-3c1332920e5c?w=40&h=40&fit=crop', avatarHint: 'pink flower' },
        time: '9 hours ago',
        unread: true,
        messagePreview: 'I have a Hammacher Schlemmer watch listed for sale on Depop. I found 2 of...',
    },
    {
        id: 5,
        type: 'seller_offer',
        user: { name: 'Zeke', avatar: 'https://images.unsplash.com/photo-1582298539293-8255957a84b1?w=40&h=40&fit=crop', avatarHint: 'moon sculpture' },
        time: '10 hours ago',
        unread: true,
        offerPrice: '$840',
        itemImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=64&h=64&fit=crop',
        itemImageHint: 'woman sunglasses'
    },
    {
        id: 6,
        type: 'buyer_offer',
        user: { name: 'Fernando', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop', avatarHint: 'man looking away' },
        time: '10 hours ago',
        unread: true,
        offerPrice: '$820',
        itemImage: 'https://placehold.co/64x64/f8f8f8/c0c0c0.png',
        itemImageHint: 'shop stats'
    },
    {
        id: 7,
        type: 'depop_message',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/000000/FFFFFF.png', avatarHint: 'depop logo' },
        time: '1 day ago',
        unread: false,
        messagePreview: 'New feature alert! You can now bundle items for a discount.',
    },
    {
        id: 8,
        type: 'buyer_offer',
        user: { name: 'Macallen Brashen', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop', avatarHint: 'woman face' },
        time: '10 hours ago',
        unread: false,
        offerPrice: '$600',
        itemImage: 'https://placehold.co/64x64/f8f8f8/c0c0c0.png',
        itemImageHint: 'shop stats'
    },
];

const MessageItem = ({ msg }: { msg: Message }) => {
    const renderContent = () => {
        switch (msg.type) {
            case 'buyer_offer':
            case 'seller_offer':
                return (
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                            {msg.unread && <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0"></div>}
                            <p className="font-semibold truncate">{msg.user.name}</p>
                        </div>
                        <p className="font-bold text-base mt-0.5">💰 Offered {msg.offerPrice}</p>
                        <p className="text-sm text-muted-foreground">{msg.time}</p>
                    </div>
                );
            case 'user_message':
            case 'depop_message':
                return (
                     <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                            {msg.unread && <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0"></div>}
                            <p className="font-semibold truncate">{msg.user.name}</p>
                        </div>
                        <p className="text-sm text-muted-foreground truncate mt-0.5">{msg.messagePreview}</p>
                        <p className="text-sm text-muted-foreground">{msg.time}</p>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <li className="p-3 flex items-center space-x-4 hover:bg-accent cursor-pointer transition-colors border-b">
            <Avatar className="h-12 w-12 border">
                <AvatarImage src={msg.user.avatar} alt={msg.user.avatarHint} data-ai-hint={msg.user.avatarHint} />
                <AvatarFallback>{msg.user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            {renderContent()}
            {msg.itemImage && (
                <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                    <Image src={msg.itemImage} alt={msg.itemImageHint || 'Item'} data-ai-hint={msg.itemImageHint} width={48} height={48} className="object-cover w-full h-full" />
                </div>
            )}
        </li>
    );
};


export default function InboxTab() {
  return (
    <div className="animate-fade-in bg-background">
        <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-3 flex justify-between items-center">
             <div className="w-10"></div>
            <h1 className="text-xl font-bold text-center">Inbox</h1>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Filter className="w-6 h-6" />
                </Button>
                <Button variant="ghost" size="icon" className="relative h-9 w-9">
                    <Bell className="w-6 h-6" />
                    <div className="absolute top-0 right-0 -mt-0.5 -mr-0.5">
                        <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">435</span>
                    </div>
                </Button>
            </div>
      </header>

      <div className="px-3">
        <Card className="p-3 flex items-center justify-between cursor-pointer hover:bg-accent shadow-none border rounded-xl">
            <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <div className="flex items-center gap-2">
                    <span className="font-semibold">Respond to offers</span>
                    <div className="flex items-center gap-1.5 text-red-500 text-sm font-semibold">
                       <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                       <span>9+ to action</span>
                    </div>
                </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Card>
      </div>

      <ul className="mt-2">
        {messages.map((msg) => (
          <MessageItem key={msg.id} msg={msg} />
        ))}
      </ul>
    </div>
  );
}
