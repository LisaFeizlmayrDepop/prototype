"use client";

import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, Send, Eye, Shirt } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const ChatPage = () => {
    const router = useRouter();
    const params = useParams();
    const chatId = params.id;

    // Mock data for the chat. In a real app, you'd fetch this based on chatId.
    const chatData = {
        username: 'neemzpop',
        userAvatar: 'https://images.unsplash.com/photo-1537815749002-de6a533c64db?w=40&h=40&fit=crop',
        userAvatarHint: 'pug dog',
        item: {
            name: 'Branded T-shirt',
            price: '$15',
            originalPrice: '$20',
            status: 'Order in transit',
            progress: 60,
        },
        messages: [
            { type: 'date', content: 'May 12 2025' },
            { type: 'user', content: 'Hey, I am usually a US 8 do you think it will fit?' },
            { type: 'self_offer', content: '$15 $20', subContent: 'Offer accepted' },
            { type: 'date', content: 'May 13 2025' },
            { type: 'user', content: 'Yes, it runs big so shall be fine.' },
            { type: 'date', content: 'May 14 2025' },
            { type: 'system', title: 'You bought this item', content: "The seller has received your order. Most sellers ship within 3 days. We'll keep you posted with updates at the top of this chat." },
            { type: 'date', content: 'May 17 2025' },
            { type: 'system', title: 'Your order has shipped', content: "It's on the way! You can track its progress from the card at the top of this chat." },
        ]
    };

    const MessageBubble = ({ message, index }: { message: any; index: number }) => {
        switch (message.type) {
            case 'user':
                return (
                    <div className="flex items-start gap-2.5 my-2">
                        <Avatar className="h-8 w-8 border">
                            <AvatarImage src={chatData.userAvatar} data-ai-hint={chatData.userAvatarHint} />
                            <AvatarFallback>{chatData.username.substring(0,1).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="bg-muted p-3 rounded-r-lg rounded-b-lg max-w-[75%]">
                            <p className="text-sm">{message.content}</p>
                        </div>
                    </div>
                );
            case 'self_offer':
                return (
                    <div className="flex justify-end my-2">
                        <div className="bg-muted p-3 rounded-l-lg rounded-b-lg max-w-[75%] text-right">
                            <p className="text-sm"><span className="font-bold">{message.content.split(' ')[0]}</span> <span className="line-through text-muted-foreground">{message.content.split(' ')[1]}</span></p>
                            <p className="text-sm font-semibold">{message.subContent}</p>
                        </div>
                    </div>
                );
            case 'system':
                const isLastSystemMessage = !chatData.messages.slice(index + 1).some(m => m.type === 'system' || m.type === 'date');
                return (
                    <>
                        <div className="flex items-start gap-4 py-4">
                            <Eye className="w-5 h-5 text-muted-foreground mt-1 flex-shrink-0"/>
                            <div className="text-left flex-1">
                                <p className="text-xs text-muted-foreground">Only visible to you</p>
                                <p className="font-bold text-sm">{message.title}</p>
                                <p className="text-sm text-muted-foreground">{message.content}</p>
                            </div>
                        </div>
                        {!isLastSystemMessage && <Separator />}
                    </>
                );
            case 'date':
                return (
                    <div className="text-center text-xs text-muted-foreground my-4">
                        {message.content}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
         <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative animate-fade-in">
                <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-4 flex items-center gap-4 border-b">
                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => router.push('/?tab=inbox')}>
                        <ChevronLeft className="w-6 h-6" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8 border">
                           <AvatarImage src={chatData.userAvatar} data-ai-hint={chatData.userAvatarHint} />
                           <AvatarFallback>{chatData.username.substring(0,1).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <h1 className="text-lg font-bold">{chatData.username}</h1>
                    </div>
                </header>

                <div className="p-4 border-b">
                     <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
                           <Shirt className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <div className="flex-grow">
                            <div className="flex justify-between items-baseline">
                                <p className="font-bold">{chatData.item.name}</p>
                                <p className="text-sm"><span className="font-bold">{chatData.item.price}</span> <span className="line-through text-muted-foreground">{chatData.item.originalPrice}</span></p>
                            </div>
                            <p className="text-sm text-blue-500 font-semibold">{chatData.item.status}</p>
                            <Progress value={chatData.item.progress} className="h-1 mt-2" />
                        </div>
                    </div>
                    <Button className="w-full mt-4 bg-foreground hover:bg-foreground/90 text-background font-bold">Track order</Button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-hide">
                    {chatData.messages.map((msg, index) => <MessageBubble key={index} message={msg} index={index}/>)}
                </div>

                <footer className="p-4 border-t bg-background">
                    <div className="relative">
                        <Input placeholder="Write a private message" className="rounded-full pr-12 bg-muted border-none h-11" />
                        <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 text-foreground">
                            <Send className="w-5 h-5 -rotate-45" />
                        </Button>
                    </div>
                </footer>
            </div>
        </div>
    )
}

export default ChatPage;
