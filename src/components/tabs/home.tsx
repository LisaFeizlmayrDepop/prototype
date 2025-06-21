
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Send, SlidersHorizontal } from 'lucide-react';

const feedItems = [
  {
    id: 1,
    user: { name: 'Sustainably_Stylin', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=40&h=40&fit=crop' },
    item: {
      src: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=500&h=500&fit=crop',
      hint: 'striped shirt',
      name: 'Vintage Striped Button-Up',
      price: '$35.00',
      size: 'M',
      likes: 12,
    },
    followers: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=20&h=20&fit=crop',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=20&h=20&fit=crop',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=20&h=20&fit=crop',
    ],
    followerLikes: 'and 3 others liked this',
  },
  {
    id: 2,
    user: { name: 'Retro_Finds', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop' },
    item: {
      src: 'https://images.unsplash.com/photo-1584735174965-48c48d7edfde?w=500&h=500&fit=crop',
      hint: 'denim jacket',
      name: 'Classic 80s Denim Jacket',
      price: '$75.00',
      size: 'L',
      likes: 45,
    },
    followers: [
      'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=20&h=20&fit=crop',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=20&h=20&fit=crop',
    ],
    followerLikes: 'and 12 others liked this',
  }
];

export default function HomeTab() {
  return (
    <div className="animate-fade-in">
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-3 border-b flex justify-between items-center">
        <h1 className="text-2xl font-bold font-headline">depop</h1>
        <div className="flex items-center gap-4">
          <button className="focus:outline-none">
            <SlidersHorizontal className="h-6 w-6 text-foreground" />
          </button>
          <button className="focus:outline-none">
            <Send className="h-6 w-6 text-foreground" />
          </button>
        </div>
      </header>
      
      <main>
        {feedItems.map((feedItem) => (
          <div key={feedItem.id} className="border-b">
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <Image src={feedItem.user.avatar} alt={feedItem.user.name} width={40} height={40} />
                </div>
                <span className="font-bold text-sm">{feedItem.user.name}</span>
              </div>
              <Button variant="outline" className="h-8 text-xs font-bold rounded-full">Follow</Button>
            </div>
            
            <div className="relative aspect-square w-full">
              <Image src={feedItem.item.src} alt={feedItem.item.hint} data-ai-hint={feedItem.item.hint} fill className="object-cover" />
            </div>

            <div className="p-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-lg">{feedItem.item.price}</span>
                <span className="text-sm bg-muted px-2 py-1 rounded-md font-semibold">Size: {feedItem.item.size}</span>
              </div>
              <p className="text-sm mt-1">{feedItem.item.name}</p>
              
              <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {feedItem.followers.map((follower, i) => (
                    <div key={i} className="w-5 h-5 rounded-full overflow-hidden border-2 border-background">
                       <Image src={follower} alt={`follower ${i}`} width={20} height={20} />
                    </div>
                  ))}
                </div>
                <span>{feedItem.followerLikes}</span>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
