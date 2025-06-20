import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, Filter, Menu, Search, Wand2 } from 'lucide-react';
import Image from 'next/image';

type MessageType = 'offer' | 'dispute' | 'message' | 'review' | 'purchase';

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
}

const messages: Message[] = [
    {
        id: 1,
        type: 'offer',
        user: { name: 'garm_dealer', avatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=40&h=40&fit=crop', avatarHint: 'man with glasses' },
        text: 'Made you a £12 offer',
        time: 'Expires in 23h',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1596755094514-7673569232a4?w=64&h=64&fit=crop',
        itemImageHint: 'blue shirt'
    },
    {
        id: 2,
        type: 'dispute',
        user: { name: 'retro_threads', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=40&h=40&fit=crop', avatarHint: 'woman redhead' },
        text: 'Raised a dispute',
        time: '2hrs ago',
        unread: true,
        itemImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=64&h=64&fit=crop',
        itemImageHint: 'black t-shirt'
    },
    {
        id: 3,
        type: 'message',
        user: { name: 'thrift_king', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop', avatarHint: 'man smiling' },
        text: '"Hey do you ship to Switzer..."',
        time: '3hrs ago',
        unread: true,
    },
    {
        id: 4,
        type: 'review',
        user: { name: 'vintage_vixen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop', avatarHint: 'woman smiling' },
        text: 'Left you a review',
        time: '4hrs ago',
        unread: false,
        itemImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=64&h=64&fit=crop',
        itemImageHint: 'colorful shirts'
    },
    {
        id: 5,
        type: 'purchase',
        user: { name: 'archive_auctions', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop', avatarHint: 'man with beard' },
        text: 'Bought your item',
        time: '4hrs ago',
        unread: false,
    },
    {
        id: 6,
        type: 'message',
        user: { name: 'Depop', avatar: 'https://placehold.co/40x40/000000/FFFFFF.png', avatarHint: 'depop logo' },
        text: 'Your payout is on its way!',
        time: '1 day ago',
        unread: false,
    },
];

const MessageItem = ({ msg }: { msg: Message }) => {
    const renderRightContent = () => {
        if (msg.type === 'purchase') {
            return (
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <Wand2 className="w-6 h-6 text-muted-foreground" />
                </div>
            )
        }
        if (msg.itemImage) {
            return (
                <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border bg-muted flex items-center justify-center">
                    <Image src={msg.itemImage} alt={msg.itemImageHint || 'Item'} data-ai-hint={msg.itemImageHint} width={48} height={48} className="object-cover w-full h-full" />
                </div>
            )
        }
        return null;
    }

    return (
        <li className="px-4 py-3 flex items-center gap-4 hover:bg-accent cursor-pointer transition-colors border-b">
            <Avatar className="h-10 w-10 border flex-shrink-0">
                <AvatarImage src={msg.user.avatar} alt={msg.user.avatarHint} data-ai-hint={msg.user.avatarHint} />
                <AvatarFallback>{msg.user.name.substring(0, 1).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
                <p className="text-sm truncate">
                    <span className="font-semibold">{msg.user.name}</span>
                    <span> {msg.text}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{msg.time}</p>
            </div>
            <div className="ml-auto flex-shrink-0">
              {renderRightContent()}
            </div>
        </li>
    );
};


export default function InboxTab() {
  return (
    <div className="animate-fade-in bg-background">
        <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-2 py-2 flex justify-between items-center border-b">
            <div className="flex items-center gap-0">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Menu className="w-6 h-6" />
                </Button>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Search className="w-6 h-6" />
                </Button>
            </div>
            <h1 className="text-xl font-bold text-center">Inbox</h1>
            <div className="flex items-center gap-0">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Filter className="w-6 h-6" />
                </Button>
                <Button variant="ghost" size="icon" className="relative h-9 w-9">
                    <Bell className="w-6 h-6" />
                </Button>
            </div>
      </header>
      
      <div className="px-4 py-3 border-b">
        <div className="flex items-center gap-2">
            <Button variant="secondary" className="rounded-full font-semibold h-8 px-4">Selling offers</Button>
            <Button variant="outline" className="rounded-full font-semibold h-8 px-4">To ship</Button>
            <Button variant="outline" className="rounded-full font-semibold h-8 px-4">Unread</Button>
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
