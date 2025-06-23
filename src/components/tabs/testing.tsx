
"use client";

import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Bell, AlertTriangle, Truck, Check, X } from 'lucide-react';
import Image from 'next/image';
import { useSimulation } from '@/contexts/simulation-context';
import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from '@/lib/utils';


const issues = [
    {
        id: 1,
        respondBy: 'Respond in 8 hrs 32 min',
        item: { name: 'Branded T-shirt', reason: 'Item not as described', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=64&h=64&fit=crop', imageHint: 'patterned t-shirt' },
    },
    {
        id: 2,
        respondBy: 'Respond in 1 day 4 hrs',
        item: { name: 'Vintage Jeans', reason: 'Not received', image: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=64&h=64&fit=crop', imageHint: 'denim jeans' },
    },
    {
        id: 3,
        respondBy: 'Respond in 2 days',
        item: { name: 'Nike Sneakers', reason: 'Item not as described', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=64&h=64&fit=crop', imageHint: 'red sneaker' },
    },
    {
        id: 4,
        respondBy: 'Respond in 3 days',
        item: { name: 'Summer Dress', reason: 'Damaged in transit', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=64&h=64&fit=crop', imageHint: 'summer dress' },
    },
    {
        id: 5,
        respondBy: 'Respond in 4 days',
        item: { name: 'Leather Boots', reason: 'Not received', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=64&h=64&fit=crop', imageHint: 'leather boots' },
    },
];

const offers = [
  {
    id: 13,
    user: { name: '5evak', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop', avatarHint: 'man profile picture' },
    item: { description: 'Vintage T-Shirt', image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=64&h=64&fit=crop', imageHint: 'plain t-shirt' },
    offerPrice: '$820.00',
    expiresIn: 'Expires in 21 hours'
  },
  {
    id: 14,
    user: { name: 'payne_ella136', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop', avatarHint: 'woman smiling' },
    item: { description: 'Beige Trench Coat', image: 'https://images.unsplash.com/photo-1591047139829-d916bb69a6c3?w=64&h=64&fit=crop', imageHint: 'beige coat' },
    offerPrice: '$820.00',
    expiresIn: 'Expires in 21 hours'
  },
  {
    id: 15,
    user: { name: 'usretro', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop', avatarHint: 'woman portrait' },
    item: { description: 'Vintage Denim Jeans', image: 'https://images.unsplash.com/photo-1602293589914-9e1951082df5?w=64&h=64&fit=crop', imageHint: 'denim jeans' },
    offerPrice: '$820.00',
    expiresIn: 'Expires in 14 hours'
  },
  {
    id: 16,
    user: { name: 'thriftgod', avatar: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=40&h=40&fit=crop', avatarHint: 'dog wearing glasses' },
    item: { description: 'Patterned T-Shirt', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=64&h=64&fit=crop', imageHint: 'patterned t-shirt' },
    offerPrice: '$55.00',
    expiresIn: 'Expires in 10 hours'
  },
  {
    id: 17,
    user: { name: 'stylequeen', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=40&h=40&fit=crop', avatarHint: 'woman fashion model' },
    item: { description: 'Brown Jacket', image: 'https://images.unsplash.com/photo-1593030103050-5422c343de05?w=64&h=64&fit=crop', imageHint: 'brown jacket' },
    offerPrice: '$95.00',
    expiresIn: 'Expires in 18 hours'
  },
];

const shipping = [
    {
        id: 1,
        shipBy: 'Ship in 3 days',
        item: { name: 'Branded T-shirt', details: '$10 • L', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=64&h=64&fit=crop', imageHint: 'patterned t-shirt' },
    },
    {
        id: 2,
        shipBy: 'Ship in 1 day',
        item: { name: 'Nike Sneakers', details: '$85 • 9.5', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=64&h=64&fit=crop', imageHint: 'red sneaker' },
    },
    {
        id: 3,
        shipBy: 'Ship in 2 days',
        item: { name: 'Vintage Denim Jacket', details: '$45 • M', image: 'https://images.unsplash.com/photo-1584735174965-48c48d7edfde?w=64&h=64&fit=crop', imageHint: 'denim jacket' },
    },
    {
        id: 4,
        shipBy: 'Ship in 4 days',
        item: { name: 'Summer Dress', details: '$30 • S', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=64&h=64&fit=crop', imageHint: 'summer dress' },
    },
     {
        id: 5,
        shipBy: 'Ship in 1 day',
        item: { name: 'Leather Boots', details: '$120 • 8', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=64&h=64&fit=crop', imageHint: 'leather boots' },
    },
];

function parseTimeToAction(timeString: string): number {
  if (!timeString) return Infinity;
  let totalMinutes = 0;
  
  const daysMatch = timeString.match(/(\d+)\s+day/);
  if (daysMatch) totalMinutes += parseInt(daysMatch[1], 10) * 24 * 60;

  const hoursMatch = timeString.match(/(\d+)\s+h(?:ou)?r/);
  if (hoursMatch) totalMinutes += parseInt(hoursMatch[1], 10) * 60;
  
  const minMatch = timeString.match(/(\d+)\s+min/);
  if (minMatch) totalMinutes += parseInt(minMatch[1], 10);

  return totalMinutes > 0 ? totalMinutes : Infinity;
}


const TaskItem = ({ task, isOfferAccepted, onAcceptOffer }: { task: any; isOfferAccepted?: boolean; onAcceptOffer?: (id: number) => void; }) => {
    const router = useRouter();

    const [translateX, setTranslateX] = React.useState(0);
    const [isSwiping, setIsSwiping] = React.useState(false);
    const swipeRef = React.useRef<HTMLDivElement>(null);
    const startX = React.useRef(0);

    const handleSwipeStart = (e: React.TouchEvent<HTMLDivElement>) => {
        if (task.type !== 'offer') return;
        startX.current = e.touches[0].clientX;
        setIsSwiping(true);
        if (swipeRef.current) {
            swipeRef.current.style.transition = 'none';
        }
    };

    const handleSwipeMove = (e: React.TouchEvent<HTMLDivElement>) => {
        if (!isSwiping || task.type !== 'offer') return;
        const currentX = e.touches[0].clientX;
        let diffX = currentX - startX.current;

        if (diffX > 0) diffX = 0; // Prevent right swipe
        if (diffX < -220) diffX = -220; // Limit left swipe

        setTranslateX(diffX);
    };

    const handleSwipeEnd = () => {
        if (!isSwiping || task.type !== 'offer') return;
        setIsSwiping(false);
        if (swipeRef.current) {
            swipeRef.current.style.transition = 'transform 0.2s ease-out';
        }
        if (translateX < -100) {
            setTranslateX(-210);
        } else {
            setTranslateX(0);
        }
    };
    
    const handleActionClick = (e: React.MouseEvent, action: () => void) => {
        e.stopPropagation();
        action();
        setTranslateX(0);
    };

    const getTaskDetails = () => {
        switch(task.type) {
            case 'dispute':
                return {
                    id: task.id,
                    avatarSrc: 'https://placehold.co/40x40/e53e3e/FFFFFF.png?text=D',
                    avatarHint: 'Depop logo D',
                    avatarFallback: 'D',
                    userName: "Order Issue",
                    text: <><AlertTriangle className="w-4 h-4 inline-block mr-1 text-destructive" />{task.item.reason}</>,
                    time: task.respondBy,
                    itemImage: task.item.image,
                    itemImageHint: task.item.imageHint,
                    clickHandler: () => router.push('/issues'),
                };
            case 'offer':
                 return {
                    id: task.data.id,
                    avatarSrc: task.data.user.avatar,
                    avatarHint: task.data.user.avatarHint,
                    avatarFallback: task.data.user.name.substring(0,1),
                    userName: task.data.user.name,
                    text: <>Offer received: <span className="font-bold">{task.data.offerPrice}</span></>,
                    time: task.data.expiresIn,
                    itemImage: task.data.item.image,
                    itemImageHint: task.data.item.imageHint,
                    clickHandler: () => router.push(`/chat/${task.data.id}`),
                };
            case 'shipping':
                 return {
                    id: task.data.id,
                    avatarSrc: 'https://placehold.co/40x40/e53e3e/FFFFFF.png?text=S',
                    avatarHint: 'Shipping icon',
                    avatarFallback: 'S',
                    userName: "Order to ship",
                    text: <><Truck className="w-4 h-4 inline-block mr-1" /> {task.data.item.name}</>,
                    time: task.data.shipBy,
                    itemImage: task.data.item.image,
                    itemImageHint: task.data.item.imageHint,
                    clickHandler: () => router.push('/shipping'),
                };
            default:
                return null;
        }
    }

    const details = getTaskDetails();
    if (!details) return null;
    const offerTask = task.type === 'offer' ? task.data : null;

    const DeclineButton = (props: React.ComponentProps<typeof Button>) => (
        <Button {...props}>
            <X className="w-5 h-5"/>
            <span className="ml-1">Decline</span>
        </Button>
    )

    const AcceptButton = (props: React.ComponentProps<typeof Button>) => (
         <Button {...props}>
            <Check className="w-5 h-5"/>
            <span className="ml-1">{isOfferAccepted ? 'Accepted' : 'Accept'}</span>
        </Button>
    )

    return (
        <li className="relative bg-background overflow-hidden">
             {task.type === 'offer' && (
                <div className="absolute top-0 right-0 h-full flex items-center z-0">
                    <AcceptButton 
                        onClick={(e) => handleActionClick(e, () => onAcceptOffer && onAcceptOffer(offerTask.id))} 
                        className={cn("h-full w-[105px] rounded-none text-white flex-row gap-1 text-sm", isOfferAccepted ? "bg-gray-400" : "bg-green-500 hover:bg-green-600")}
                        disabled={isOfferAccepted}
                    />
                    <Button onClick={(e) => handleActionClick(e, () => {})} className="h-full w-[105px] rounded-none bg-gray-500 hover:bg-gray-600 text-white flex-row gap-1 text-sm">Counter</Button>
                </div>
             )}
            <div
                ref={swipeRef}
                className="relative z-10 bg-background"
                style={{ transform: `translateX(${translateX}px)` }}
                onTouchStart={handleSwipeStart}
                onTouchMove={handleSwipeMove}
                onTouchEnd={handleSwipeEnd}
            >
                <div onClick={details.clickHandler} className="px-4 py-3 flex items-center gap-4 hover:bg-accent cursor-pointer transition-colors border-b">
                     <Avatar className="h-12 w-12 border flex-shrink-0">
                        <AvatarImage src={details.avatarSrc} alt={details.avatarHint} data-ai-hint={details.avatarHint} />
                        <AvatarFallback>{details.avatarFallback}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                           <div className="w-2 h-2 rounded-full bg-red-500"></div>
                           <p className="font-bold truncate">{details.userName}</p>
                        </div>
                        <p className="text-sm text-foreground truncate flex items-center">{details.text}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{details.time}</p>
                    </div>
                    {details.itemImage && (
                        <div className="ml-auto flex-shrink-0 w-12 h-12 rounded-md overflow-hidden bg-muted border">
                            <Image src={details.itemImage} alt={details.itemImageHint || 'Item'} data-ai-hint={details.itemImageHint || ''} width={48} height={48} className="object-cover w-full h-full" />
                        </div>
                    )}
                </div>
            </div>
        </li>
    );
};


export default function TestingTab() {
  const router = useRouter();
  const { saleCount, offerCount, disputeCount, likeCount } = useSimulation();
  const [isMounted, setIsMounted] = React.useState(false);
  const [acceptedOffers, setAcceptedOffers] = React.useState<Set<number>>(new Set());

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  React.useEffect(() => {
    setAcceptedOffers(new Set());
  }, [offerCount]);

  const handleAcceptOffer = (offerId: number) => {
      setAcceptedOffers(prev => new Set(prev).add(offerId));
  };
  
  const hasUnreadNotifications = isMounted && (likeCount > 0 || saleCount > 0);

  const header = (
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-2 flex justify-between items-center border-b">
          <div className="w-20"></div> {/* Spacer */}
          <h1 className="text-xl font-bold text-center">Tasks</h1>
          <div className="flex items-center gap-0 w-20 justify-end">
              <Button variant="ghost" size="icon" className="relative h-9 w-9" onClick={() => router.push('/notifications')}>
                  <Bell className="w-6 h-6" />
                  {hasUnreadNotifications && (
                      <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-red-500 ring-1 ring-background"></div>
                  )}
              </Button>
          </div>
      </header>
  );

  const highPriorityTasks = isMounted ? issues.slice(0, disputeCount).map(item => ({...item, type: 'dispute'})) : [];

  const otherTasksRaw = isMounted ? [
      ...offers.slice(0, offerCount).map(o => ({
          id: `offer-${o.id}`,
          type: 'offer',
          sortTime: parseTimeToAction(o.expiresIn),
          data: o
      })),
      ...shipping.slice(0, saleCount).map(s => ({
          id: `shipping-${s.id}`,
          type: 'shipping',
          sortTime: parseTimeToAction(s.shipBy),
          data: s
      }))
  ] : [];

  const otherTasks = otherTasksRaw.sort((a, b) => a.sortTime - b.sortTime);

  const allTasks = [...highPriorityTasks, ...otherTasks];
  const noTasks = isMounted && allTasks.length === 0;

  return (
    <div className="animate-fade-in bg-background">
        {header}
        
        <main className="pb-4">
            {noTasks ? (
                <div className="text-center p-8 text-muted-foreground">
                    <p>No tasks to complete right now.</p>
                </div>
            ) : (
                <ul>
                    {allTasks.map((task, index) => (
                        <TaskItem
                            key={`${task.type}-${(task.data?.id || task.id)}-${index}`}
                            task={task}
                            isOfferAccepted={task.type === 'offer' && acceptedOffers.has(task.data.id)}
                            onAcceptOffer={handleAcceptOffer}
                        />
                    ))}
                </ul>
            )}
        </main>
    </div>
  );
}
