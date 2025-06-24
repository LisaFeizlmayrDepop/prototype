
"use client";

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import { ChevronLeft, X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { useSimulation } from '@/contexts/simulation-context';
import React from 'react';
import FloatingActionButtons from '@/components/floating-action-buttons';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile' | 'testing';

interface Offer {
  id: number;
  user: {
    name: string;
    avatar: string;
    avatarHint: string;
  };
  item: {
    image: string;
    imageHint: string;
    description: string;
  };
  offerPrice: string;
  originalPrice: string;
  expiresIn: string;
}

const offersData: Offer[] = [
  {
    id: 13,
    user: {
      name: '5evak',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop',
      avatarHint: 'man profile picture'
    },
    item: {
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop',
      imageHint: 'white t-shirt',
      description: 'Vintage T-Shirt'
    },
    offerPrice: '$820.00',
    originalPrice: '$1,000.00',
    expiresIn: 'Expires in 21 hours'
  },
  {
    id: 14,
    user: {
      name: 'payne_ella136',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop',
      avatarHint: 'woman smiling'
    },
    item: {
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzaG9lc3xlbnwwfHx8fDE3NTA2OTgwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      imageHint: 'red sneaker',
      description: 'Red Sneakers'
    },
    offerPrice: '$820.00',
    originalPrice: '$1,000.00',
    expiresIn: 'Expires in 21 hours'
  },
  {
    id: 15,
    user: {
      name: 'usretro',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop',
      avatarHint: 'woman portrait'
    },
    item: {
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100&h=100&fit=crop',
      imageHint: 'blue jeans',
      description: 'Vintage Denim Jeans'
    },
    offerPrice: '$820.00',
    originalPrice: '$1,000.00',
    expiresIn: 'Expires in 14 hours'
  },
  {
    id: 16,
    user: {
      name: 'thriftgod',
      avatar: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=40&h=40&fit=crop',
      avatarHint: 'dog wearing glasses'
    },
    item: {
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=80&h=80&fit=crop',
      imageHint: 'patterned t-shirt',
      description: 'Patterned T-Shirt'
    },
    offerPrice: '$55.00',
    originalPrice: '$70.00',
    expiresIn: 'Expires in 10 hours'
  },
  {
    id: 17,
    user: {
      name: 'stylequeen',
      avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=40&h=40&fit=crop',
      avatarHint: 'woman fashion model'
    },
    item: {
      image: 'https://images.unsplash.com/photo-1593030103050-5422c343de05?w=80&h=80&fit=crop',
      imageHint: 'brown jacket',
      description: 'Brown Jacket'
    },
    offerPrice: '$95.00',
    originalPrice: '$120.00',
    expiresIn: 'Expires in 18 hours'
  }
];

interface OfferCardProps {
  offer: Offer;
  isAccepted: boolean;
  onAccept: (offerId: number) => void;
}

const OfferCard = ({ offer, isAccepted, onAccept }: OfferCardProps) => {
  const router = useRouter();

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent navigation if a button inside the card is clicked.
    if ((e.target as HTMLElement).closest('button')) {
      e.stopPropagation();
      return;
    }
    router.push(`/chat/${offer.id}`);
  };
  
  return (
    <Card className="overflow-hidden shadow-none border-none bg-secondary/70 rounded-xl hover:bg-secondary cursor-pointer" onClick={handleCardClick}>
      <CardContent className="p-4 space-y-4">
        <div className="flex justify-between items-start">
          <p className="text-sm text-muted-foreground">{offer.expiresIn}</p>
          <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 -mt-1 text-muted-foreground">
            <X className="w-5 h-5" />
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={offer.user.avatar} data-ai-hint={offer.user.avatarHint} />
              <AvatarFallback>{offer.user.name.substring(0, 1)}</AvatarFallback>
            </Avatar>
            <p className="font-bold text-sm">{offer.user.name}</p>
          </div>
          <div className="text-right">
              <p className="font-bold text-base">{offer.offerPrice}</p>
              <p className="text-sm text-muted-foreground line-through">{offer.originalPrice}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
            <Image src={offer.item.image} alt={offer.item.imageHint} data-ai-hint={offer.item.imageHint} width={64} height={64} className="object-cover" />
          </div>
          <p className="text-sm text-muted-foreground">{offer.item.description}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-1">
            <Button variant="outline" className="font-bold" disabled={isAccepted}>Counter</Button>
            {isAccepted ? (
                <Button disabled className="font-bold bg-green-600 text-white hover:bg-green-600/90">
                    Accepted
                </Button>
            ) : (
                <Button onClick={() => onAccept(offer.id)} className="font-bold bg-foreground text-background hover:bg-foreground/90">Accept</Button>
            )}
        </div>
      </CardContent>
    </Card>
  );
};


function OffersPageContent({ onBack }: { onBack: () => void }) {
    const { offerCount } = useSimulation();
    const [isMounted, setIsMounted] = React.useState(false);
    const [acceptedOffers, setAcceptedOffers] = React.useState<Set<number>>(new Set());

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    // Reset accepted offers when offerCount changes
    React.useEffect(() => {
        setAcceptedOffers(new Set());
    }, [offerCount]);

    const handleAcceptOffer = (offerId: number) => {
        setAcceptedOffers(prev => new Set(prev).add(offerId));
    };

    const showOffers = isMounted && offerCount > 0;

    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Respond to offers {showOffers && `(${offerCount})`}</h1>
            </header>
            
            <main className="p-4 space-y-3">
              {showOffers ? (
                offersData.slice(0, offerCount).map(offer => (
                  <OfferCard
                    offer={offer}
                    key={offer.id}
                    isAccepted={acceptedOffers.has(offer.id)}
                    onAccept={handleAcceptOffer}
                  />
                ))
              ) : (
                <div className="text-center p-8 text-muted-foreground">
                    <p>No new offers to respond to.</p>
                </div>
              )}
            </main>
        </div>
    );
}


export default function OffersRoute() {
    const router = useRouter();

    const handleTabChange = (tabId: Tab) => {
        router.push(`/?tab=${tabId}`);
    };

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-20 scrollbar-hide">
                    <OffersPageContent onBack={() => router.back()} />
                </div>
                <BottomNav activeTab="inbox" setActiveTab={handleTabChange} />
                <FloatingActionButtons />
            </div>
        </div>
    );
}
    
