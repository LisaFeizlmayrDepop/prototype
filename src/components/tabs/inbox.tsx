import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const messages = [
  { id: 1, user: "Seller123", message: "Hey! Is this still available?", time: "2m ago", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&q=80", unread: true },
  { id: 2, user: "CoolFinds", message: "Your order has been shipped!", time: "1h ago", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&q=80" },
  { id: 3, user: "VintageVibes", message: "I can do $50 for the jacket.", time: "5h ago", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=40&h=40&fit=crop&q=80" },
  { id: 4, user: "Depop Team", message: "Welcome to Depop! Find out how...", time: "1d ago", avatar: "https://placehold.co/40x40/E81F00/FFFFFF.png" },
  { id: 5, user: "Buyer_Bestie", message: "Thanks for the fast shipping!", time: "3d ago", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&q=80" },
  { id: 6, user: "ArchiveWears", message: "Perfect, thank you so much!", time: "4d ago", avatar: "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=40&h=40&fit=crop&q=80" },

];

export default function InboxTab() {
  return (
    <div className="animate-fade-in">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b">
        <h1 className="text-2xl font-bold font-headline mb-4">Inbox</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search messages" className="pl-10 bg-muted" />
        </div>
      </header>
      <ul className="divide-y">
        {messages.map((msg) => (
          <li key={msg.id} className="p-4 flex items-start space-x-4 hover:bg-accent cursor-pointer transition-colors">
            <Avatar className="h-12 w-12 border">
              <AvatarImage src={msg.avatar} alt={msg.user} />
              <AvatarFallback>{msg.user.substring(0,2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <p className="font-bold">{msg.user}</p>
                <p className="text-xs text-muted-foreground">{msg.time}</p>
              </div>
              <p className={cn("text-sm text-muted-foreground mt-1", msg.unread && "text-foreground font-semibold")}>{msg.message}</p>
            </div>
            {msg.unread && <div className="w-2.5 h-2.5 bg-primary rounded-full mt-1.5 shrink-0"></div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
